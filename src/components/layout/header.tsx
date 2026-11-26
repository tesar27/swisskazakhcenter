import Link from "next/link";

import { navigation } from "@/data/site-content";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Swiss Kazakh Cultural Center home">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#152640] text-sm font-bold text-white">
            SK
          </div>
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-[#7a5c31]">
              Swiss Kazakh
            </div>
            <div className="text-xs font-medium text-slate-600">
              Cultural Center
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-700 md:flex">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-[#152640]">
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="#membership"
          className="rounded-full bg-[#152640] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0e1d32]"
        >
          Become a member
        </Link>
      </div>
    </header>
  );
}
