"use client";

import Link from "next/link";

import { useLocale } from "@/hooks/use-locale";

export function Newsletter() {
  const { t } = useLocale();

  return (
    <section id="contact" className="bg-[#152640] py-20 text-white">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#d9c3a1]">
          {t.newsletter.eyebrow}
        </p>
        <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
          {t.newsletter.title}
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-200">
          {t.newsletter.description}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="mailto:hello@swisskazakhcenter.ch"
            className="inline-flex items-center justify-center rounded-full bg-[#d9c3a1] px-7 py-3.5 text-sm font-semibold text-[#152640] transition hover:bg-[#d3b27f]"
          >
            {t.newsletter.primaryCta}
          </Link>
          <Link
            href="mailto:hello@swisskazakhcenter.ch"
            className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/5"
          >
            {t.newsletter.secondaryCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
