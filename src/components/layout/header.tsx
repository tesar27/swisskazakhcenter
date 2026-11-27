"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import {
  localeFlags,
  localeLabels,
  localeOrder,
} from "@/i18n/translations";
import { useLocale } from "@/hooks/use-locale";

const localeButtonClasses =
  "flex items-center gap-2 border border-[#e7e2dc] bg-white px-2.5 py-2 text-sm font-medium text-[#19212c] transition hover:border-[#c62838] hover:text-[#c62838]";

export function Header() {
  const { locale, setLocale, t } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (menuRef.current && !menuRef.current.contains(target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-[0_1px_0_rgba(25,33,44,0.08)]">
      <div className="bg-[#1b3653] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] sm:px-8 lg:px-12">
          <span>Switzerland · Kazakhstan</span>
          <span className="hidden text-white/75 sm:inline">
            {t.footer.address}
          </span>
        </div>
      </div>

      <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-8 lg:px-12">
        <Link href="/" className="flex shrink-0 items-center" aria-label="Swiss Kazakh Cultural Center home">
          <div className="relative h-20 w-20 overflow-visible sm:h-[5.5rem] sm:w-[5.5rem]">
            <Image
              src="/logo.png"
              alt="Swiss Kazakh Cultural Center logo"
              fill
              priority
              sizes="88px"
              quality={100}
              className="h-full w-full object-contain"
            />
          </div>
        </Link>

        <nav
          id="primary-navigation"
          className={`absolute left-0 right-0 top-full flex-col border-t border-[#eee9e2] bg-white px-5 py-3 shadow-lg md:static md:flex md:translate-x-0 md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0 md:shadow-none lg:gap-8 ${
            isMenuOpen ? "flex" : "hidden"
          } md:flex`}
        >
          {Object.entries(t.nav).map(([key, label]) => (
            <Link
              key={key}
              href={
                key === "about"
                  ? "#about"
                  : key === "membership"
                    ? "#membership"
                    : key === "events"
                      ? "#events"
                      : key === "network"
                        ? "#network"
                        : "#contact"
              }
              className="border-b border-[#eee9e2] py-3 text-sm font-medium text-[#3d4855] transition hover:text-[#c62838] md:border-0 md:py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
          <Link
            href="#membership"
            className="mt-3 inline-flex min-h-11 items-center justify-center bg-[#c62838] px-5 text-sm font-semibold text-white transition hover:bg-[#a91f2d] md:hidden"
            onClick={() => setIsMenuOpen(false)}
          >
            {t.cta}
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            className="inline-flex h-10 w-10 flex-col items-center justify-center gap-1.5 border border-[#e7e2dc] text-[#19212c] md:hidden"
            onClick={() => setIsMenuOpen((current) => !current)}
          >
            <span className="h-0.5 w-4 bg-current" />
            <span className="h-0.5 w-4 bg-current" />
            <span className="h-0.5 w-4 bg-current" />
          </button>

          <div className="relative" ref={menuRef}>
            <button
              type="button"
              aria-label={`Select language, current language: ${localeLabels[locale]}`}
              aria-expanded={isOpen}
              aria-controls="language-menu"
              className={localeButtonClasses}
              onClick={() => setIsOpen((current) => !current)}
            >
              <span aria-hidden="true" className="text-lg leading-none">
                {localeFlags[locale]}
              </span>
            </button>

            <div
              id="language-menu"
              className={`absolute right-0 top-full mt-2 w-44 origin-top overflow-hidden border border-[#e7e2dc] bg-white shadow-[0_18px_45px_rgba(15,23,42,0.12)] transition-all duration-200 ease-out ${
                isOpen
                  ? "pointer-events-auto translate-y-0 opacity-100"
                  : "pointer-events-none -translate-y-1 opacity-0"
              }`}
            >
              {localeOrder.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm font-medium transition ${
                    locale === option
                      ? "bg-[#f7f4ef] text-[#19212c]"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                  onClick={() => {
                    setLocale(option);
                    setIsOpen(false);
                  }}
                >
                  <span aria-hidden="true" className="text-base leading-none">
                    {localeFlags[option]}
                  </span>
                  <span>{localeLabels[option]}</span>
                </button>
              ))}
            </div>
          </div>

          <Link
            href="#membership"
            className="hidden min-h-11 min-w-[160px] items-center justify-center bg-[#c62838] px-5 text-sm font-semibold text-white transition hover:bg-[#a91f2d] md:inline-flex"
          >
            {t.cta}
          </Link>
        </div>
      </div>
    </header>
  );
}
