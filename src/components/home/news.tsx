"use client";

import Image from "next/image";
import Link from "next/link";

import { useLocale } from "@/hooks/use-locale";

export function News() {
  const { t } = useLocale();

  const events = [
    { ...t.news.upcoming, theme: "bg-[#9e343b]", number: "01" },
    { ...t.news.past, theme: "bg-[#26395d]", number: "02" },
  ];

  return (
    <section
      aria-label={t.news.sectionLabel}
      className="relative z-10 mx-auto -mt-12 max-w-7xl px-5 pb-12 sm:-mt-20 sm:px-8 lg:px-12"
    >
      <div className="grid gap-5 lg:grid-cols-[2fr_3fr] lg:gap-6">
        <article className="bg-white p-3 shadow-[0_12px_35px_rgba(25,33,44,0.08)]">
          <div className="relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden bg-[#1b3653] p-8 text-white sm:min-h-[30rem] sm:p-10 lg:h-full">
            <Image
              src="/hero-landscape.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="-z-20 object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101925]/95 via-[#101925]/60 to-[#101925]/20"
            />
            <p className="text-sm font-semibold uppercase tracking-wide">
              {t.news.featuredLabel}
            </p>
            <h2 className="mt-5 max-w-md text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              {t.news.featuredTitle}
            </h2>
            <Link
              href="#about"
              className="mt-6 w-fit text-sm font-semibold underline decoration-white/60 underline-offset-4 transition hover:decoration-white"
            >
              {t.news.featuredLink}
            </Link>
          </div>
        </article>

        <div className="grid gap-5 lg:gap-6">
          {events.map((event) => (
            <article
              key={event.number}
              className="bg-white p-6 shadow-[0_12px_35px_rgba(25,33,44,0.08)] sm:p-8"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                <h2 className="text-2xl font-semibold tracking-tight text-[#30343a] sm:text-3xl">
                  {event.heading}
                </h2>
                <Link
                  href="#events"
                  className="text-sm font-semibold text-[#c62838] transition hover:text-[#a91f2d]"
                >
                  {t.news.eventsLink} <span aria-hidden="true">›</span>
                </Link>
              </div>
              <div className="mt-7 flex flex-col gap-5 sm:flex-row">
                <div
                  aria-hidden="true"
                  className={`relative flex aspect-[2/1] w-full shrink-0 items-center justify-center overflow-hidden p-4 sm:w-44 lg:w-48 ${event.theme}`}
                >
                  <div className="absolute -left-8 -top-12 h-32 w-32 rotate-45 border-[18px] border-white/10" />
                  <div className="absolute -bottom-14 -right-4 h-32 w-32 rotate-45 border-[18px] border-white/10" />
                  <div className="relative border border-white/50 px-5 py-3 text-center text-white">
                    <p className="text-[9px] font-semibold tracking-[0.2em]">
                      SWISS · KAZAKH
                    </p>
                    <p className="mt-1 text-2xl font-semibold">{event.number}</p>
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#c62838]">{event.date}</p>
                  <p className="mt-1 text-sm text-[#69727b]">{event.location}</p>
                  <h3 className="mt-3 text-base font-semibold leading-snug text-[#19212c] sm:text-lg">
                    {event.title}
                  </h3>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
