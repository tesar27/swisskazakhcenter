"use client";

import { useLocale } from "@/hooks/use-locale";

const sponsorStyles = [
  "font-serif text-[#253343]",
  "font-sans font-bold tracking-[0.12em] text-[#176a88]",
  "font-sans font-bold tracking-tight text-[#885918]",
  "font-sans font-bold tracking-[0.08em] text-[#35724c]",
  "font-serif text-[#a62d54]",
  "font-sans font-semibold tracking-wide text-[#645b54]",
];

export function Sponsors() {
  const { t } = useLocale();

  return (
    <section aria-labelledby="sponsors-heading" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <h2
          id="sponsors-heading"
          className="text-center text-3xl font-semibold tracking-tight text-[#30343a] sm:text-4xl"
        >
          {t.sponsors.title}
        </h2>
        <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 sm:mt-16 sm:grid-cols-3 sm:gap-y-16">
          {sponsorStyles.map((style, index) => (
            <li
              key={style}
              className="flex min-h-24 flex-col items-center justify-center text-center"
            >
              <span className={`text-xl uppercase sm:text-2xl ${style}`}>
                {t.sponsors.placeholder} {String(index + 1).padStart(2, "0")}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
