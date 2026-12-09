"use client";

import Link from "next/link";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { sponsorshipWorkflowCopy } from "@/data/sponsorship-workflow";
import { useLocale } from "@/hooks/use-locale";

export function SponsorshipOverview() {
  const { locale } = useLocale();
  const copy =
    sponsorshipWorkflowCopy[locale] ?? sponsorshipWorkflowCopy.en;
  const overviewSteps =
    copy.overviewSteps ?? sponsorshipWorkflowCopy.en.overviewSteps;

  return (
    <>
      <Header />
      <main className="min-h-dvh bg-[#fbfaf8]">
        <div className="mx-auto max-w-5xl px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c62838]">
            Sponsorship
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-[-0.045em] text-[#1b3653] sm:text-5xl sm:leading-tight">
            {copy.overviewTitle}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#5f6872] sm:text-xl sm:leading-9">
            {copy.overviewLead}
          </p>
          <Link
            href="/sponsorship/apply"
            className="mt-8 inline-flex min-h-12 items-center justify-center bg-[#c62838] px-7 text-sm font-semibold text-white transition hover:bg-[#a91f2d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c62838]"
          >
            {copy.becomeSponsor}
          </Link>

          <section className="mt-16 border-t border-[#e7e2dc] pt-8 sm:mt-20 sm:pt-10">
            <h2 className="text-2xl font-semibold tracking-tight text-[#1b3653] sm:text-3xl">
              {copy.processTitle}
            </h2>
            <ol className="mt-7 grid gap-x-8 sm:grid-cols-3">
              {overviewSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="border-t border-[#e7e2dc] py-5 sm:py-6"
                >
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#c62838]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 text-lg font-semibold text-[#1b3653]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#5f6872]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <p className="mt-8 border-l-2 border-[#c62838] bg-white px-5 py-4 text-sm leading-7 text-[#3d4855]">
            {copy.overviewNote}
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
