interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2" | "h3";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  as: HeadingTag = "h2",
}: SectionHeaderProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";
  const titleColor = tone === "light" ? "text-black" : "text-white";
  const descColor = tone === "light" ? "text-neutral-700" : "text-neutral-300";
  const eyebrowColor = tone === "light" ? "text-gold-dark" : "text-gold";

  return (
    <div className={`max-w-3xl ${alignment}`}>
      {eyebrow && (
        <p
          className={`text-xs font-bold uppercase tracking-[0.16em] ${eyebrowColor} mb-2.5`}
        >
          {eyebrow}
        </p>
      )}
      <HeadingTag
        className={`text-3xl sm:text-4xl font-bold tracking-tight ${titleColor} leading-tight`}
      >
        {title}
      </HeadingTag>
      {description && (
        <p className={`mt-4 text-base sm:text-lg ${descColor} leading-relaxed`}>
          {description}
        </p>
      )}
    </div>
  );
}
