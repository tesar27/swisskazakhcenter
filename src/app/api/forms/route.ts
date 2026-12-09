import { EmailConfigurationError, sendFormEmail } from "@/lib/email";

type FormFields = Record<string, string>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const membershipDefinitions = {
  individual: {
    subject: "Swiss-Kazakh Center membership application — Individual",
    labels: {
      fullName: "Full name",
      residenceCountry: "Country of residence",
      citizenship: "Citizenship",
      profession: "Occupation / professional field",
      reason: "Reason for applying",
      email: "Email",
      phone: "Phone number",
      city: "City",
      country: "Country",
    },
    required: [
      "fullName",
      "residenceCountry",
      "citizenship",
      "profession",
      "email",
      "phone",
      "city",
      "country",
    ],
  },
  company: {
    subject: "Swiss-Kazakh Center membership application — Company",
    labels: {
      organizationName: "Official company / organization name",
      organizationType: "Organization type",
      registrationCountry: "Country of registration",
      industry: "Industry / field of activity",
      website: "Official website",
      registrationNumber: "Registration number",
      organizationDescription: "Brief organization description",
      representativeName: "Authorized representative",
      position: "Position / title",
      email: "Email",
      phone: "Phone number",
      country: "Country",
      city: "City",
    },
    required: [
      "organizationName",
      "organizationType",
      "registrationCountry",
      "industry",
      "website",
      "organizationDescription",
      "representativeName",
      "position",
      "email",
      "phone",
      "country",
      "city",
    ],
  },
} as const;

const sponsorshipDefinition = {
  subject: "Sponsorship Inquiry",
  labels: {
    organizationName: "Company / Organization Name",
    contactPerson: "Contact Person",
    position: "Position / Job Title",
    country: "Country",
    email: "Email Address",
    phone: "Phone Number",
    message: "Message",
  },
  required: ["contactPerson", "position", "country", "email", "phone", "message"],
} as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function validateFields(
  input: unknown,
  labels: Record<string, string>,
  required: readonly string[],
): FormFields | null {
  if (!isRecord(input)) return null;

  const allowed = new Set(Object.keys(labels));
  if (Object.keys(input).some((key) => !allowed.has(key))) return null;

  const fields: FormFields = {};
  for (const [key, value] of Object.entries(input)) {
    if (typeof value !== "string") return null;
    const trimmed = value.trim();
    const maxLength = key === "message" || key === "organizationDescription" ? 5000 : 500;
    if (trimmed.length > maxLength || trimmed.includes("\0")) return null;
    fields[key] = trimmed;
  }

  if (required.some((key) => !fields[key])) return null;
  if (!emailPattern.test(fields.email ?? "")) return null;
  if (fields.website) {
    try {
      const website = new URL(fields.website);
      if (website.protocol !== "http:" && website.protocol !== "https:") return null;
    } catch {
      return null;
    }
  }

  return fields;
}

function formatFields(fields: FormFields, labels: Record<string, string>) {
  return Object.entries(labels)
    .map(([key, label]) => `${label}: ${fields[key] || "—"}`)
    .join("\n");
}

function badRequest(message: string, status = 400) {
  return Response.json({ error: message }, { status });
}

function getErrorCode(error: unknown) {
  if (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    typeof error.code === "string"
  ) {
    return error.code;
  }
  return "UNKNOWN";
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) {
    return badRequest("Request origin is required.", 403);
  }
  try {
    if (new URL(origin).origin !== new URL(request.url).origin) {
      return badRequest("Request origin is not allowed.", 403);
    }
  } catch {
    return badRequest("Invalid request origin.", 403);
  }

  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return badRequest("Expected a JSON request.", 415);
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 20_000) {
    return badRequest("Request is too large.", 413);
  }

  let payload: unknown;
  try {
    const body = await request.text();
    if (new TextEncoder().encode(body).length > 20_000) {
      return badRequest("Request is too large.", 413);
    }
    payload = JSON.parse(body);
  } catch {
    return badRequest("Invalid JSON request.");
  }

  if (!isRecord(payload)) return badRequest("Invalid form submission.");

  let subject: string;
  let text: string;
  let replyTo: string;

  if (payload.kind === "membership") {
    if (
      (payload.category !== "individual" && payload.category !== "company") ||
      payload.rulesAccepted !== true ||
      payload.dataConsent !== true
    ) {
      return badRequest("Membership terms and data consent are required.");
    }

    const definition = membershipDefinitions[payload.category];
    const fields = validateFields(
      payload.fields,
      definition.labels,
      definition.required,
    );
    if (!fields) return badRequest("Please check the required membership fields.");

    subject = definition.subject;
    replyTo = fields.email;
    text = [
      `Membership category: ${payload.category === "individual" ? "Individual" : "Company"}`,
      `Annual fee: CHF ${payload.category === "individual" ? "100" : "300"}`,
      "",
      formatFields(fields, definition.labels),
      "",
      "Membership rules accepted: Yes",
      "Personal data processing consent: Yes",
    ].join("\n");
  } else if (payload.kind === "sponsorship") {
    if (payload.dataConsent !== true) {
      return badRequest("Data processing consent is required.");
    }

    const fields = validateFields(
      payload.fields,
      sponsorshipDefinition.labels,
      sponsorshipDefinition.required,
    );
    if (!fields) return badRequest("Please check the required sponsorship fields.");

    subject = sponsorshipDefinition.subject;
    replyTo = fields.email;
    text = [
      "Sponsorship inquiry received from the Swiss-Kazakh Center website.",
      "",
      formatFields(fields, sponsorshipDefinition.labels),
      "",
      "Personal data processing consent: Yes",
    ].join("\n");
  } else {
    return badRequest("Unknown form type.");
  }

  try {
    await sendFormEmail({ subject, text, replyTo });
    return Response.json({ ok: true });
  } catch (error) {
    if (error instanceof EmailConfigurationError) {
      console.error("Form email delivery is not configured.");
      return Response.json(
        { error: "Email delivery is temporarily unavailable." },
        { status: 503 },
      );
    }

    console.error("Form email delivery failed.", {
      name: error instanceof Error ? error.name : "UnknownError",
      code: getErrorCode(error),
    });
    return Response.json(
      { error: "Your form could not be sent. Please try again later." },
      { status: 502 },
    );
  }
}
