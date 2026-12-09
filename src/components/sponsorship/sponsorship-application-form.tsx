"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { sponsorshipWorkflowCopy } from "@/data/sponsorship-workflow";
import { useLocale } from "@/hooks/use-locale";
import {
  readSponsorshipConsent,
  saveSponsorshipConsent,
  subscribeToSponsorshipConsent,
} from "@/lib/form-consent";

const inputClasses =
  "mt-2 min-h-12 w-full border border-[#d9d4cd] bg-white px-4 py-3 text-sm text-[#19212c] outline-none transition placeholder:text-[#8a929a] focus:border-[#1b3653] focus:ring-2 focus:ring-[#1b3653]/15";

export function SponsorshipApplicationForm() {
  const { locale } = useLocale();
  const copy = sponsorshipWorkflowCopy[locale];
  const dataConsent = useSyncExternalStore(
    subscribeToSponsorshipConsent,
    readSponsorshipConsent,
    () => false,
  );
  const [status, setStatus] = useState<"idle" | "pending" | "error" | "success">(
    "idle",
  );

  async function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const fields = Object.fromEntries(
      copy.fields.map((field) => [
        field.name,
        String(formData.get(field.name) ?? ""),
      ]),
    );

    setStatus("pending");
    try {
      const response = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "sponsorship",
          fields,
          dataConsent,
        }),
      });

      if (!response.ok) {
        throw new Error("Sponsorship submission failed");
      }

      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <Header />
      <main className="min-h-dvh bg-[#fbfaf8]">
        <div className="mx-auto max-w-5xl px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c62838]">
            Sponsorship
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-[#1b3653] sm:text-5xl">
            {copy.title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#5f6872]">
            {copy.intro}
          </p>

          {status === "success" ? (
            <div
              role="status"
              className="mt-10 whitespace-pre-line border border-[#e7e2dc] border-l-4 border-l-[#35724c] bg-white p-6 text-sm leading-7 text-[#3d4855] sm:p-9"
            >
              {copy.success}
            </div>
          ) : (
            <form
              onSubmit={submitRequest}
              className="mt-10 border border-[#e7e2dc] bg-white p-6 sm:p-9"
            >
              <h2 className="border-l-2 border-[#c62838] pl-4 text-xl font-semibold text-[#1b3653] sm:text-2xl">
                {copy.formTitle}
              </h2>
              <div className="mt-7 grid gap-x-6 gap-y-5 sm:grid-cols-2">
                {copy.fields.map((field) => (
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
                        rows={5}
                        placeholder={copy.messagePlaceholder}
                        className={inputClasses}
                      />
                    ) : (
                      <input
                        name={field.name}
                        type={field.type ?? "text"}
                        required={field.required !== false}
                        autoComplete={
                          field.name === "email"
                            ? "email"
                            : field.name === "phone"
                              ? "tel"
                              : undefined
                        }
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
                  onChange={(event) =>
                    saveSponsorshipConsent(event.currentTarget.checked)
                  }
                  required
                  className="mt-1 h-4 w-4 shrink-0 accent-[#1b3653]"
                />
                <span>{copy.dataConsent}</span>
              </label>

              <button
                type="submit"
                disabled={status === "pending"}
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center bg-[#1b3653] px-7 text-sm font-semibold text-white transition hover:bg-[#102940] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1b3653] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status === "pending" ? copy.submitting : copy.submit}
              </button>
              {status === "error" && (
                <p
                  role="alert"
                  className="mt-5 border-l-2 border-[#c62838] pl-4 text-sm leading-6 text-[#3d4855]"
                >
                  {copy.error}
                </p>
              )}
            </form>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
