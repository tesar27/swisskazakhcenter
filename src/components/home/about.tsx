"use client";

import { SectionHeading } from "@/components/ui/section-heading";
import { useLocale } from "@/hooks/use-locale";

export function About() {
  const { t } = useLocale();

  return (
    <section id="about" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.about.eyebrow}
          title={t.about.title}
          description={t.about.description}
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {t.about.pillars.map((item) => (
            <article key={item.title} className="rounded-[1.75rem] border border-slate-200 bg-[#f8f5f0] p-6 shadow-sm">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#e9dcc4] text-lg font-semibold text-[#152640]">
                {item.title.charAt(0)}
              </div>
              <h3 className="text-xl font-semibold text-[#101828]">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
