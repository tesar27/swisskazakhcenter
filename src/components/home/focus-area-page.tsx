"use client";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { useLocale } from "@/hooks/use-locale";

export function FocusAreaPage({ labelIndex }: { labelIndex: 0 | 1 | 2 }) {
  const { t } = useLocale();

  return (
    <>
      <Header />
      <main>
        <h1>{t.hero.focusAreas[labelIndex]}</h1>
      </main>
      <Footer />
    </>
  );
}
