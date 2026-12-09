import nodemailer, { type Transporter } from "nodemailer";

export class EmailConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EmailConfigurationError";
  }
}

let transporter: Transporter | undefined;

function getTransporter() {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  const port = Number(process.env.SMTP_PORT || 587);

  if (
    !host ||
    !user ||
    !pass ||
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65535
  ) {
    throw new EmailConfigurationError(
      "SMTP_HOST, SMTP_USER, SMTP_PASS and a valid SMTP_PORT are required",
    );
  }

  transporter ??= nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      requireTLS: port !== 465,
      auth: { user, pass },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    });

  return { mailer: transporter, user };
}

export async function sendFormEmail({
  subject,
  text,
  replyTo,
}: {
  subject: string;
  text: string;
  replyTo: string;
}) {
  const { mailer, user } = getTransporter();
  const to = process.env.SMTP_TO?.trim() || "info@swisskazakhcenter.ch";

  await mailer.sendMail({
    from: { name: "Swiss-Kazakh Center website", address: user },
    to,
    replyTo,
    subject,
    text,
  });
}
