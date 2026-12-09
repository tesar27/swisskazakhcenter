"use client";

import Image from "next/image";
import Link from "next/link";

import { News } from "@/components/home/news";
import { useLocale } from "@/hooks/use-locale";

const focusAreaLinks = [
  { href: "/culture", labelIndex: 0 },
  { href: "/education", labelIndex: 1 },
  { href: "/networking", labelIndex: 2 },
] as const;

export function Hero() {
  const { t } = useLocale();

  return (
    <>
      <section className="relative isolate flex min-h-[min(760px,calc(100svh-7rem))] items-center overflow-hidden bg-[#142033] text-white">
        <Image
          src="/hero-landscape.jpg"
          alt=""
          fill
          fetchPriority="high"
          sizes="100vw"
          className="-z-20 object-cover object-[center_45%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(13,25,42,0.12)_0%,rgba(13,25,42,0.20)_48%,rgba(13,25,42,0.08)_100%),linear-gradient(0deg,rgba(13,25,42,0.35),transparent_35%)]"
        />

        <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mx-auto mt-7 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-6xl lg:text-7xl">
              {t.hero.titleLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>

            <ul className="mt-9 flex flex-wrap justify-center gap-8">
              {focusAreaLinks.map(({ href, labelIndex }) => (
                <li key={href} className="w-40 sm:w-44">
                  <Link
                    href={href}
                    className="inline-flex min-h-12 w-full items-center justify-center border-2 border-white/80 bg-white/15 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    {t.hero.focusAreas[labelIndex]}
                  </Link>
                </li>
              ))}
            </ul>

            {/* <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="#membership"
                className="inline-flex min-h-12 items-center justify-center gap-3 bg-[#c62838] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#a91f2d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {t.hero.primary}
                <span aria-hidden="true">↗</span>
              </Link>
              <Link
                href="#about"
                className="inline-flex min-h-12 items-center justify-center border border-white/50 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {t.hero.secondary}
              </Link>
            </div> */}
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden items-center justify-between border-t border-white/25 px-8 py-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/70 sm:flex lg:px-12">
          <span>Switzerland</span>
          <span>One community · shared possibilities</span>
          <span>Kazakhstan</span>
        </div>
      </section>

      <News />

      {/* <div className="border-b border-[#e7e2dc] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-[#e7e2dc] px-5 sm:grid-cols-4 sm:divide-y-0 sm:px-8 lg:px-12">
          {t.stats.map((stat) => (
            <div key={stat.label} className="px-4 py-5 sm:px-6 sm:py-6">
              <p className="text-lg font-semibold tracking-tight text-[#19212c] sm:text-xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs leading-5 text-[#69727b] sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div> */}
    </>
  );
}
