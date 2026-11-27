"use client";

import Link from "next/link";

import { navigation } from "@/data/site-content";
import { useLocale } from "@/hooks/use-locale";

export function Footer() {
  const { t } = useLocale();

  return (
    <footer className="bg-[#19212c] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.4fr_0.8fr_0.8fr] lg:px-12 lg:py-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#ff8992]">
            {t.footer.companyName}
          </p>
          <h3 className="mt-4 max-w-md text-2xl font-semibold tracking-tight text-white">
            {t.footer.title}
          </h3>
          <p className="mt-4 max-w-md text-sm leading-7 text-white/65">
            {t.footer.description}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55">
            {t.footer.contact}
          </p>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li>{t.footer.address}</li>
            <li>{t.footer.phone}</li>
            <li>
              <Link href={`mailto:${t.footer.email}`} className="transition hover:text-white">
                {t.footer.email}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55">
            {t.footer.explore}
          </p>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            {navigation.map((item) => (
              <li key={item.key}>
                <Link href={item.href} className="transition hover:text-white">
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
