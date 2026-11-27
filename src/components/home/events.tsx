"use client";

import { SectionHeading } from "@/components/ui/section-heading";
import { useLocale } from "@/hooks/use-locale";

export function Events() {
  const { t } = useLocale();

  return (
    <section id="events" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow={t.events.eyebrow}
          title={t.events.title}
          description={t.events.description}
        />

        <div className="mt-14 divide-y divide-[#e7e2dc] border-y border-[#e7e2dc]">
          {t.events.items.map((event) => (
            <article
              key={event.title}
              className="grid gap-4 py-7 sm:grid-cols-[170px_1fr] sm:gap-8 sm:py-8 lg:grid-cols-[210px_1fr_180px]"
            >
              <div className="flex items-center gap-3 text-sm font-semibold text-[#c62838] sm:block sm:pt-1">
                <span className="h-px w-6 bg-[#c62838] sm:hidden" />
                {event.date}
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#687482]">
                  {event.location}
                </div>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#19212c] sm:text-2xl">
                  {event.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-[#5f6872]">
                  {event.description}
                </p>
              </div>
              <a
                href={`mailto:hello@swisskazakhcenter.ch?subject=${encodeURIComponent(event.title)}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1b3653] transition hover:text-[#c62838] sm:col-start-2 lg:col-start-3 lg:items-start lg:pt-1"
              >
                Get in touch <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
