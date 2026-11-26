"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { localeFlags, localeLabels, localeOrder, type Locale } from "@/i18n/translations";
import { useLocale } from "@/hooks/use-locale";

const localeButtonClasses =
  "flex items-center gap-2 rounded-full border border-slate-200 bg-white px-2.5 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:text-[#152640]";

export function Header() {
  const { locale, setLocale, t } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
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
    <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/80 backdrop-blur-xl">
      <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label="Swiss Kazakh Cultural Center home"
        >
          <div className="relative h-10 w-10 overflow-hidden rounded-full bg-[#152640] ring-1 ring-slate-200">
            <Image
              src="/logo.png"
              alt="Swiss Kazakh Cultural Center logo"
              fill
              priority
              sizes="40px"
              quality={100}
              className="h-full w-full object-cover"
            />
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

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 text-sm font-medium text-slate-700 md:flex">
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
              className="transition hover:text-[#152640]"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              aria-label="Select language"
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
              className={`absolute left-0 top-full mt-2 w-44 origin-top overflow-hidden rounded-2xl border border-slate-200 bg-white/95 shadow-[0_18px_45px_rgba(15,23,42,0.12)] backdrop-blur-sm transition-all duration-200 ease-out ${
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
                      ? "bg-[#f4efe8] text-[#152640]"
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
            className="hidden min-w-[180px] justify-center rounded-full bg-[#152640] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0e1d32] sm:inline-flex"
          >
            {t.cta}
          </Link>
        </div>
      </div>
    </header>
  );
}
