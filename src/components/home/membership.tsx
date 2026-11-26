import Link from "next/link";

import { SectionHeading } from "@/components/ui/section-heading";
import { memberships } from "@/data/site-content";

export function Membership() {
  return (
    <section id="membership" className="bg-[#f3efe8] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Membership"
          title="Join a premium community of professionals and partners"
          description="Whether you are building a business relationship, expanding your network, or supporting cultural exchange, your membership helps shape the next chapter of Swiss-Kazakh collaboration."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {memberships.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-[2rem] border p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${
                plan.featured
                  ? "border-[#152640] bg-[#152640] text-white shadow-[0_20px_50px_rgba(21,38,64,0.2)]"
                  : "border-slate-200 bg-white text-slate-900"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-2xl font-semibold">{plan.name}</h3>
                {plan.featured ? (
                  <span className="rounded-full bg-[#d2b78d] px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#152640]">
                    Popular
                  </span>
                ) : null}
              </div>

              <div className="mt-6 text-4xl font-semibold tracking-tight">
                {plan.price}
                <span className="ml-2 text-base font-medium opacity-75">/ year</span>
              </div>

              <p className={`mt-5 text-sm leading-6 ${plan.featured ? "text-slate-200" : "text-slate-600"}`}>
                {plan.description}
              </p>

              <ul className={`mt-6 space-y-3 text-sm ${plan.featured ? "text-slate-200" : "text-slate-700"}`}>
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <span className={`inline-block h-2.5 w-2.5 rounded-full ${plan.featured ? "bg-[#d2b78d]" : "bg-[#152640]"}`} />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href="#contact"
                className={`mt-8 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${
                  plan.featured
                    ? "bg-[#d9c3a1] text-[#152640] hover:bg-[#d3b27f]"
                    : "bg-[#152640] text-white hover:bg-[#0d1c2d]"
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
