"use client";

import Link from "next/link";

import { useLocale } from "@/hooks/use-locale";

export function Footer() {
  const { t } = useLocale();

  return (
    <footer id="contact" className="border-t border-slate-200 bg-[#f4efe8]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.4fr_0.8fr_0.8fr] lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#7a5c31]">
            {t.footer.companyName}
          </p>
          <h3 className="mt-4 text-2xl font-semibold text-[#101828]">
            {t.footer.title}
          </h3>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-600">
            {t.footer.description}
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
            {t.footer.contact}
          </p>
          <ul className="mt-4 space-y-3 text-sm text-slate-700">
            <li>{t.footer.address}</li>
            <li>{t.footer.phone}</li>
            <li>
              <Link href={`mailto:${t.footer.email}`} className="hover:text-[#152640]">
                {t.footer.email}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
            {t.footer.explore}
          </p>
          <ul className="mt-4 space-y-3 text-sm text-slate-700">
            {t.footer.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-[#152640]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
