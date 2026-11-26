import Link from "next/link";

import { contactDetails } from "@/data/site-content";

export function Footer() {
  return (
    <footer id="contact" className="border-t border-slate-200 bg-[#f4efe8]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.4fr_0.8fr_0.8fr] lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#7a5c31]">
            Swiss Kazakh Cultural Center
          </p>
          <h3 className="mt-4 text-2xl font-semibold text-[#101828]">
            Building trust between Switzerland and Kazakhstan.
          </h3>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-600">
            We help professionals, families, and businesses meet in a welcoming environment where culture, dialogue, and commerce grow together.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
            Contact
          </p>
          <ul className="mt-4 space-y-3 text-sm text-slate-700">
            <li>{contactDetails.address}</li>
            <li>{contactDetails.phone}</li>
            <li>
              <Link href={`mailto:${contactDetails.email}`} className="hover:text-[#152640]">
                {contactDetails.email}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
            Explore
          </p>
          <ul className="mt-4 space-y-3 text-sm text-slate-700">
            <li>
              <Link href="#about" className="hover:text-[#152640]">
                About
              </Link>
            </li>
            <li>
              <Link href="#membership" className="hover:text-[#152640]">
                Membership
              </Link>
            </li>
            <li>
              <Link href="#events" className="hover:text-[#152640]">
                Events
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
