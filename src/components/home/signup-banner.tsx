"use client";

import { useState, type FormEvent } from "react";

import { useLocale } from "@/hooks/use-locale";

export function SignupBanner() {
  const { t } = useLocale();
  const [email, setEmail] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent("Newsletter subscription request");
    const body = encodeURIComponent(`Please add ${email} to the newsletter.`);
    window.location.href = `mailto:${t.footer.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section className="relative overflow-hidden bg-[#c62838] py-12 text-white sm:py-16">
      <svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        className="absolute bottom-0 left-0 h-12 w-12 fill-[#fbfaf8] sm:h-16 sm:w-16"
      >
        <path d="M0 0v64h64z" />
      </svg>
      <div className="relative mx-auto grid max-w-7xl gap-6 px-5 pb-4 sm:px-8 lg:grid-cols-[1fr_2fr] lg:items-center lg:gap-12 lg:px-12">
        <h2 className="text-3xl font-semibold uppercase tracking-tight sm:text-4xl">
          {t.signupBanner.title}
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:flex-row sm:items-end">
          <div className="min-w-0 flex-1">
            <label htmlFor="signup-email" className="text-sm font-semibold">
              {t.newsletter.placeholder}
            </label>
            <div className="relative mt-2">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="pointer-events-none absolute left-4 top-1/2 h-6 w-6 -translate-y-1/2"
              >
                <rect x="3" y="5" width="18" height="14" rx="1" />
                <path d="m3 6 9 7 9-7" />
              </svg>
              <input
                id="signup-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="min-h-12 w-full bg-white/25 py-3 pl-14 pr-4 text-white outline-none focus-visible:ring-2 focus-visible:ring-white"
              />
            </div>
            <p className="mt-2 text-xs text-white/85">{t.signupBanner.emailNotice}</p>
          </div>
          <button
            type="submit"
            className="min-h-12 border border-white px-10 py-3 text-sm font-semibold uppercase transition hover:bg-white hover:text-[#c62838] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:self-center"
          >
            {t.newsletter.button}
          </button>
        </form>
      </div>
    </section>
  );
}
