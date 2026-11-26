import { SectionHeading } from "@/components/ui/section-heading";
import { events } from "@/data/site-content";

export function Events() {
  return (
    <section id="events" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Events"
          title="Opportunities to meet, exchange, and grow"
          description="Our program is designed for meaningful encounters—business introductions, cultural exchanges, and conversations that lead to real partnerships."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {events.map((event) => (
            <article key={event.title} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-[#faf7f2] shadow-sm">
              <div className="bg-[#152640] px-5 py-4 text-sm font-medium text-[#f0dcb7]">{event.date}</div>
              <div className="p-6">
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a5c31]">
                  {event.location}
                </div>
                <h3 className="mt-4 text-2xl font-semibold text-[#101828]">{event.title}</h3>
                <p className="mt-4 text-sm leading-6 text-slate-600">{event.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
