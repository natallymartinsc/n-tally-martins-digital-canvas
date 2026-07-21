interface Props {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({ eyebrow, title, description, align = "left" }: Props) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-primary-glow">
        <span className="h-px w-8 bg-primary-glow" />
        {eyebrow}
      </div>
      <h2 className="mt-4 text-4xl sm:text-5xl font-bold leading-tight">{title}</h2>
      {description && (
        <p className="mt-4 text-muted-foreground text-lg leading-relaxed">{description}</p>
      )}
    </div>
  );
}
