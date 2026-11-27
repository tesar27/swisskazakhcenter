type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  tone?: "light" | "dark";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
}: SectionHeadingProps) {
  const isDark = tone === "dark";

  return (
    <div className="mx-auto max-w-3xl text-center">
      <p
        className={`text-xs font-semibold uppercase tracking-[0.28em] ${
          isDark ? "text-[#ff8992]" : "text-[#a32635]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-4 text-3xl font-semibold tracking-tight md:text-5xl ${
          isDark ? "text-white" : "text-[#19212c]"
        }`}
      >
        {title}
      </h2>
      <p
        className={`mt-5 text-base leading-7 md:text-lg ${
          isDark ? "text-white/75" : "text-[#5f6872]"
        }`}
      >
        {description}
      </p>
    </div>
  );
}
