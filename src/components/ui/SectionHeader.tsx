interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className = "",
}: SectionHeaderProps) {
  const alignClass =
    align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-3 mb-14 ${alignClass} ${className}`}>
      {eyebrow && (
        <span className="text-xs font-semibold tracking-widest uppercase text-[var(--vue-green)]">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
        {title}
      </h2>
      {/* Accent underline */}
      <div
        className={`h-1 w-16 rounded-full bg-[var(--vue-green)] ${
          align === "center" ? "mx-auto" : ""
        }`}
      />
      {subtitle && (
        <p className="max-w-xl text-base leading-relaxed mt-1 text-[var(--text-muted)]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
