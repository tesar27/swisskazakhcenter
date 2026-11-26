export function Newsletter() {
  return (
    <section className="bg-[#152640] py-20 text-white">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#d9c3a1]">
          Stay connected
        </p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
          Follow the Swiss-Kazakh community and discover new opportunities.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-200">
          Receive updates on events, member stories, and cultural initiatives designed to strengthen the Swiss-Kazakh relationship.
        </p>

        <form className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="Enter your business email"
            className="w-full rounded-full border border-white/20 bg-white/5 px-5 py-3 text-base text-white placeholder:text-slate-300 focus:border-[#d9c3a1] focus:outline-none"
            aria-label="Email address"
          />
          <button
            type="submit"
            className="rounded-full bg-[#d9c3a1] px-6 py-3 text-sm font-semibold text-[#152640] transition hover:bg-[#d1b37e]"
          >
            Sign up
          </button>
        </form>
      </div>
    </section>
  );
}
