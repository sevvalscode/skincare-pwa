type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div>
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9a6d32]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-2 text-2xl font-semibold text-[#28211d]">{title}</h2>
      {description ? (
        <p className="mt-2 text-sm leading-6 text-[var(--app-muted)]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
