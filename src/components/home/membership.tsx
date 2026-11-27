"use client";

import Link from "next/link";

import { SectionHeading } from "@/components/ui/section-heading";
import { useLocale } from "@/hooks/use-locale";

export function Membership() {
  const { t } = useLocale();

  return (
    <section id="membership" className="bg-[#f7f4ef] py-20 sm:py-24">
      <span id="sponsorship" className="block scroll-mt-28" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow={t.membership.eyebrow}
          title={t.membership.title}
          description={t.membership.description}
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {t.membership.plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col border p-7 transition duration-200 hover:-translate-y-1 hover:shadow-xl sm:p-8 ${
                plan.featured
                  ? "border-[#1b3653] bg-[#1b3653] text-white shadow-[0_20px_50px_rgba(27,54,83,0.16)]"
                  : "border-[#e7e2dc] bg-white text-slate-900"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-2xl font-semibold">{plan.name}</h3>
                {plan.featured ? (
                  <span className="bg-[#c62838] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
                    {t.membership.popular}
                  </span>
                ) : null}
              </div>

              <div className="mt-6 text-4xl font-semibold tracking-tight">
                {plan.price ?? t.membership.customPrice}
                {plan.price && (
                  <span className="ml-2 text-base font-medium opacity-75">
                    {t.membership.perYear}
                  </span>
                )}
              </div>

              <p className={`mt-5 text-sm leading-7 ${plan.featured ? "text-slate-200" : "text-slate-600"}`}>
                {plan.description}
              </p>

              <ul className={`mt-7 space-y-4 border-t pt-6 text-sm ${plan.featured ? "border-white/15 text-slate-200" : "border-[#e7e2dc] text-slate-700"}`}>
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <span className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full ${plan.featured ? "bg-[#ed3346]" : "bg-[#1b3653]"}`} />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href="#contact"
                className={`mt-8 inline-flex min-h-12 w-full items-center justify-center px-5 py-3 text-sm font-semibold transition ${
                  plan.featured
                    ? "bg-white text-[#1b3653] hover:bg-[#f1ece5]"
                    : "bg-[#1b3653] text-white hover:bg-[#102940]"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
