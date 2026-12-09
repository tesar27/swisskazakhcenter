"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";

import { translations, type Locale } from "@/i18n/translations";
import {
  clearAllFormConsents,
  resetFormConsentsOnNavigation,
} from "@/lib/form-consent";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (typeof translations)[Locale];
};

const LocaleContext = createContext<LocaleContextValue | undefined>(undefined);
const localeListeners = new Set<() => void>();
let currentLocale: Locale = "en";
let hasReadSavedLocale = false;

function getLocaleSnapshot(): Locale {
  if (!hasReadSavedLocale && typeof window !== "undefined") {
    const saved = window.localStorage.getItem("skcc-locale");
    if (saved === "en" || saved === "kk" || saved === "de" || saved === "ru") {
      currentLocale = saved;
    }
    hasReadSavedLocale = true;
  }

  return currentLocale;
}

function subscribeToLocale(listener: () => void) {
  localeListeners.add(listener);
  return () => localeListeners.delete(listener);
}

function getServerLocaleSnapshot(): Locale {
  return "en";
}

function saveLocale(locale: Locale) {
  currentLocale = locale;
  hasReadSavedLocale = true;
  window.localStorage.setItem("skcc-locale", locale);
  localeListeners.forEach((listener) => listener());
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const previousPathname = useRef(pathname);
  const locale = useSyncExternalStore(
    subscribeToLocale,
    getLocaleSnapshot,
    getServerLocaleSnapshot,
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    if (previousPathname.current !== pathname) {
      resetFormConsentsOnNavigation(previousPathname.current, pathname);
      previousPathname.current = pathname;
    }
  }, [pathname]);

  useEffect(() => {
    window.addEventListener("pagehide", clearAllFormConsents);
    return () => window.removeEventListener("pagehide", clearAllFormConsents);
  }, []);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale: saveLocale,
      t: translations[locale],
    }),
    [locale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);

  if (!context) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }

  return context;
}
