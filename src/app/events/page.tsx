"use client";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { useLocale } from "@/hooks/use-locale";

export default function EventsPage() {
  const { t } = useLocale();

  return (
    <>
      <Header />
      <main className="min-h-dvh">
        <article className="mx-auto max-w-7xl px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 lg:px-12">
          <header className="border-b border-[#e7e2dc] pb-10 sm:pb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c62838]">
              {t.events.eyebrow}
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-[#1b3653] sm:text-6xl">
              {t.events.title}
            </h1>
            <p className="mt-6 max-w-3xl text-xl leading-relaxed text-[#5f6872] sm:text-2xl">
              {t.events.description}
            </p>
          </header>

          <section className="mx-auto mt-12 max-w-5xl border-y border-[#e7e2dc] py-12 text-center sm:mt-16 sm:py-16">
            <span
              aria-hidden="true"
              className="mx-auto block h-1 w-12 bg-[#c62838]"
            />
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#5f6872] sm:text-xl">
              {t.events.comingSoon}
            </p>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
