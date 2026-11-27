"use client";

import { SectionHeading } from "@/components/ui/section-heading";
import { useLocale } from "@/hooks/use-locale";

export function About() {
  const { t } = useLocale();

  return (
    <section id="about" className="bg-[#f7f4ef] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow={t.about.eyebrow}
          title={t.about.title}
          description={t.about.description}
        />

        <div className="mt-14 grid gap-px overflow-hidden border border-[#e7e2dc] bg-[#e7e2dc] sm:grid-cols-2 xl:grid-cols-4">
          {t.about.pillars.map((item, index) => (
            <article key={item.title} className="bg-white p-6 sm:p-7">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#c62838]">
                0{index + 1}
              </p>
              <h3 className="mt-8 text-xl font-semibold tracking-tight text-[#19212c]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#5f6872]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
