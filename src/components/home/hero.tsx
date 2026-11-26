import Link from "next/link";

import { stats } from "@/data/site-content";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(21,38,64,0.12),_transparent_35%),linear-gradient(135deg,#f8f5f0_0%,#fff_55%,#f4efe8_100%)]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-24">
        <div>
          <p className="inline-flex rounded-full border border-[#d2b78d] bg-[#f6efe3] px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#7a5c31]">
            Based in Schaffhausen, Switzerland
          </p>

          <h1 className="mt-6 max-w-xl text-4xl font-semibold tracking-tight text-[#101828] sm:text-5xl lg:text-6xl">
            Building lasting cultural and business relationships.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            The Swiss Kazakh Cultural Center brings together Swiss and Kazakh entrepreneurs, professionals, families, and institutions to create trust, opportunity, and long-term collaboration.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="#membership"
              className="rounded-full bg-[#152640] px-6 py-3 text-base font-semibold text-white transition hover:bg-[#0d1c2d]"
            >
              Become a member
            </Link>
            <Link
              href="#about"
              className="rounded-full border border-slate-300 bg-white px-6 py-3 text-base font-semibold text-slate-700 transition hover:border-slate-400 hover:text-[#152640]"
            >
              Learn more
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_32px_80px_rgba(15,23,42,0.08)]">
            <div className="rounded-[1.5rem] bg-[#152640] p-6 text-white">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d9c3a1]">
                  Community
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium">
                  Members 2027
                </span>
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="text-2xl font-semibold text-[#f3dfb6]">{stat.value}</div>
                    <div className="mt-2 text-sm text-slate-200">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-[1.5rem] border border-slate-200 bg-[#f8f5f0] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#7a5c31]">
                Mission
              </p>
              <p className="mt-4 text-base leading-7 text-slate-700">
                To connect Swiss and Kazakh people through culture, business, and trusted relationships that create real long-term value.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
