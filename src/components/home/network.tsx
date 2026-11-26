"use client";

import { SectionHeading } from "@/components/ui/section-heading";
import { useLocale } from "@/hooks/use-locale";

export function Network() {
  const { t } = useLocale();

  return (
    <section id="network" className="bg-[#f8f5f0] py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <div className="rounded-[2rem] bg-[#152640] p-8 text-white shadow-[0_30px_80px_rgba(21,38,64,0.18)]">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#d9c3a1]">
            Network effect
          </p>
          <h3 className="mt-5 text-3xl font-semibold leading-tight">
            A community designed to turn introductions into long-term business value.
          </h3>
        </div>

        <div>
          <SectionHeading
            eyebrow={t.network.eyebrow}
            title={t.network.title}
            description={t.network.description}
          />

          <ul className="mt-8 space-y-4">
            {t.network.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-slate-700 shadow-sm">
                <span className="mt-1.5 inline-block h-2.5 w-2.5 rounded-full bg-[#d2b78d]" />
                <span className="text-base leading-7">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
