"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import {
  membershipCategoryLabel,
  membershipRules,
  membershipWorkflowCopy,
  type MembershipCategory,
} from "@/data/membership-workflow";
import { useLocale } from "@/hooks/use-locale";

const consentKey = (category: MembershipCategory) =>
  `skcc-membership-rules-${category}`;

const consentListeners: Record<MembershipCategory, Set<() => void>> = {
  individual: new Set(),
  company: new Set(),
};

function readMembershipConsent(category: MembershipCategory) {
  return sessionStorage.getItem(consentKey(category)) === "accepted";
}

function subscribeToMembershipConsent(
  category: MembershipCategory,
  listener: () => void,
) {
  consentListeners[category].add(listener);
  return () => consentListeners[category].delete(listener);
}

function saveMembershipConsent(category: MembershipCategory, accepted: boolean) {
  if (accepted) {
    sessionStorage.setItem(consentKey(category), "accepted");
  } else {
    sessionStorage.removeItem(consentKey(category));
  }
  consentListeners[category].forEach((listener) => listener());
}

const inputClasses =
  "mt-2 min-h-12 w-full border border-[#d9d4cd] bg-white px-4 py-3 text-sm text-[#19212c] outline-none transition placeholder:text-[#8a929a] focus:border-[#1b3653] focus:ring-2 focus:ring-[#1b3653]/15";

function WorkflowShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="min-h-dvh bg-[#fbfaf8]">
        <div className="mx-auto max-w-5xl px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20">
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
export function MembershipRulesPage({
  category,
}: {
  category: MembershipCategory;
}) {
  const { locale } = useLocale();
  const router = useRouter();
  const copy = membershipWorkflowCopy[locale];
  const accepted = useSyncExternalStore(
    (listener) => subscribeToMembershipConsent(category, listener),
    () => readMembershipConsent(category),
    () => false,
  );

  function updateConsent(checked: boolean) {
    saveMembershipConsent(category, checked);
  }

  return (
    <WorkflowShell>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c62838]">
        {copy.individual} / {copy.company}
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-[#1b3653] sm:text-5xl">
        {copy.rulesTitle}
      </h1>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-[#5f6872]">
        {copy.rulesIntro}
      </p>

      <section className="mt-10 border border-[#e7e2dc] bg-white p-6 sm:p-9">
        <div className="border-b border-[#e7e2dc] pb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#c62838]">
            {membershipCategoryLabel(category, locale)}
          </p>
          <h2 className="mt-2 text-xl font-semibold text-[#1b3653] sm:text-2xl">
            {category === "individual"
              ? "INDIVIDUAL MEMBERSHIP — TERMS & CONDITIONS"
              : "COMPANY MEMBERSHIP — TERMS & CONDITIONS"}
          </h2>
        </div>
        <ol className="mt-6 list-decimal space-y-4 pl-5 text-sm leading-7 text-[#3d4855] sm:text-base">
          {membershipRules[category].map((rule) => (
            <li key={rule} className="pl-1">
              {rule}
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-8 border-t border-[#e7e2dc] pt-6">
        <label className="flex items-start gap-3 text-sm leading-6 text-[#3d4855]">
          <input
            type="checkbox"
            checked={accepted}
            onChange={(event) => updateConsent(event.currentTarget.checked)}
            className="mt-1 h-4 w-4 shrink-0 accent-[#1b3653]"
          />
          <span>{copy.rulesAgreement}</span>
        </label>
        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/#membership"
            className="text-sm font-semibold text-[#1b3653] underline underline-offset-4 hover:text-[#c62838]"
          >
            {copy.returnToMembership}
          </Link>
          <button
            type="button"
            disabled={!accepted}
            onClick={() =>
              router.push(`/membership/apply?category=${category}`)
            }
            className="inline-flex min-h-12 items-center justify-center bg-[#1b3653] px-7 text-sm font-semibold text-white transition hover:bg-[#102940] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1b3653] disabled:cursor-not-allowed disabled:bg-[#aab2b8]"
          >
            {copy.continue}
          </button>
        </div>
      </div>
    </WorkflowShell>
  );
}
export function MembershipApplicationPage({
  category,
}: {
  category: MembershipCategory;
}) {
  const { locale } = useLocale();
  const router = useRouter();
  const copy = membershipWorkflowCopy[locale];
  const fields =
    category === "individual" ? copy.individualFields : copy.companyFields;
  const rulesChecked = useSyncExternalStore(
    (listener) => subscribeToMembershipConsent(category, listener),
    () => readMembershipConsent(category),
    () => null,
  );
  const [dataConsent, setDataConsent] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<
    "idle" | "pending" | "success" | "error"
  >("idle");

  useEffect(() => {
    if (rulesChecked === false) {
      router.replace(`/membership/rules?category=${category}`);
    }
  }, [category, router, rulesChecked]);

  async function submitApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const fieldValues = Object.fromEntries(
      fields.map((field) => [
        field.name,
        String(formData.get(field.name) ?? ""),
      ]),
    );

    setSubmissionStatus("pending");
    try {
      const response = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "membership",
          category,
          fields: fieldValues,
          rulesAccepted: rulesChecked,
          dataConsent,
        }),
      });

      if (!response.ok) {
        throw new Error("Membership submission failed");
      }

      setSubmissionStatus("success");
    } catch {
      setSubmissionStatus("error");
    }
  }

  if (rulesChecked !== true) {
    return (
      <WorkflowShell>
        <p role="status" className="text-sm text-[#5f6872]">
          {copy.rulesIntro}
        </p>
      </WorkflowShell>
    );
  }

  return (
    <WorkflowShell>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c62838]">
        {membershipCategoryLabel(category, locale)}
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-[#1b3653] sm:text-5xl">
        {copy.applicationTitle}
      </h1>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-[#5f6872]">
        {copy.applicationIntro}
      </p>

      <form
        onSubmit={submitApplication}
        className="mt-10 border border-[#e7e2dc] bg-white p-6 sm:p-9"
      >
        <h2 className="border-l-2 border-[#c62838] pl-4 text-xl font-semibold text-[#1b3653] sm:text-2xl">
          {copy.formTitle}
        </h2>
        <div className="mt-7 grid gap-x-6 gap-y-5 sm:grid-cols-2">
          {fields.map((field) => (
            <label
              key={field.name}
              className={`block text-sm font-medium text-[#3d4855] ${
                field.type === "textarea" ? "sm:col-span-2" : ""
              }`}
            >
              {field.label}
              {field.required !== false && (
                <span aria-hidden="true" className="ml-1 text-[#c62838]">
                  *
                </span>
              )}
              {field.type === "textarea" ? (
                <textarea
                  name={field.name}
                  required={field.required !== false}
                  rows={4}
                  className={inputClasses}
                />
              ) : field.type === "select" ? (
                <select
                  name={field.name}
                  required={field.required !== false}
                  defaultValue=""
                  className={inputClasses}
                >
                  <option value="" disabled>
                    —
                  </option>
                  {copy.organizationTypes.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  name={field.name}
                  type={field.type ?? "text"}
                  required={field.required !== false}
                  autoComplete={field.name === "email" ? "email" : undefined}
                  className={inputClasses}
                />
              )}
            </label>
          ))}
        </div>

        <label className="mt-8 flex items-start gap-3 border-t border-[#e7e2dc] pt-6 text-sm leading-6 text-[#3d4855]">
          <input
            type="checkbox"
            checked={dataConsent}
            onChange={(event) => setDataConsent(event.currentTarget.checked)}
            required
            className="mt-1 h-4 w-4 shrink-0 accent-[#1b3653]"
          />
          <span>{copy.dataConsent}</span>
        </label>

        <p className="mt-5 text-xs leading-5 text-[#69727b]">{copy.requiredNote}</p>
        <button
          type="submit"
          disabled={submissionStatus === "pending" || submissionStatus === "success"}
          className="mt-6 inline-flex min-h-12 w-full items-center justify-center bg-[#1b3653] px-7 text-sm font-semibold text-white transition hover:bg-[#102940] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1b3653] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {submissionStatus === "pending" ? copy.submitting : copy.submit}
        </button>
        {submissionStatus !== "idle" && (
          <p
            role={submissionStatus === "error" ? "alert" : "status"}
            className="mt-5 border-l-2 border-[#c62838] pl-4 text-sm leading-6 text-[#3d4855]"
          >
            {submissionStatus === "pending"
              ? copy.submitting
              : submissionStatus === "success"
                ? copy.submissionSuccess
                : copy.submissionError}
          </p>
        )}
      </form>

      <Link
        href={`/membership/rules?category=${category}`}
        className="mt-6 inline-block text-sm font-semibold text-[#1b3653] underline underline-offset-4 hover:text-[#c62838]"
      >
        {copy.rulesTitle}
      </Link>
    </WorkflowShell>
  );
}
