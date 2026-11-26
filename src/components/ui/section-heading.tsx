type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#7a5c31]">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#101828] md:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-7 text-slate-600 md:text-lg">
        {description}
      </p>
    </div>
  );
}
