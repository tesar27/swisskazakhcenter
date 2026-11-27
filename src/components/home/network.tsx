"use client";

import { SectionHeading } from "@/components/ui/section-heading";
import { useLocale } from "@/hooks/use-locale";

export function Network() {
  const { t } = useLocale();

  return (
    <section id="networking" className="bg-[#19212c] py-20 text-white sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-12">
        <div className="flex min-h-72 flex-col justify-between border-l-2 border-[#c62838] bg-white/[0.04] p-7 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#ff8992]">
            Network effect
          </p>
          <h3 className="mt-12 max-w-md text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            A community designed to turn introductions into long-term business value.
          </h3>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-white/55">
            Switzerland <span className="px-2 text-[#ff8992]">↔</span> Kazakhstan
          </p>
        </div>

        <div>
          <SectionHeading
            eyebrow={t.network.eyebrow}
            title={t.network.title}
            description={t.network.description}
            tone="dark"
          />

          <ul className="mt-8 divide-y divide-white/15 border-y border-white/15">
            {t.network.highlights.map((item) => (
              <li key={item} className="flex items-start gap-4 py-4 text-white/85">
                <span className="mt-2 text-sm font-semibold text-[#ff8992]">↗</span>
                <span className="text-sm leading-7 sm:text-base">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
