"use client";

import Link from "next/link";

import { useLocale } from "@/hooks/use-locale";

export function Newsletter() {
  const { t } = useLocale();

  return (
    <section
      id="contact"
      className="scroll-mt-32 bg-[#c62838] py-16 text-white sm:py-20"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-12">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/75">
            {t.newsletter.eyebrow}
          </p>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
            {t.newsletter.title}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/85 sm:text-lg">
            {t.newsletter.description}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
          <Link
            href="mailto:info@swisskazakhcenter.ch"
            className="inline-flex min-h-12 items-center justify-center gap-3 bg-white px-6 py-3 text-sm font-semibold text-[#19212c] transition hover:bg-[#f3ece7]"
          >
            {t.newsletter.primaryCta}
            <span aria-hidden="true">↗</span>
          </Link>
          <Link
            href="mailto:info@swisskazakhcenter.ch"
            className="inline-flex min-h-12 items-center justify-center border border-white/60 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            {t.newsletter.secondaryCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
