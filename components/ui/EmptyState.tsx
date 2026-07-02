type EmptyStateProps = {
  title: string;
  description: string;
};

export default function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="rounded-[1.25rem] border border-dashed border-[#b9a184]/40 bg-[#fffaf4]/62 p-8 text-center">
      <h3 className="text-lg font-semibold text-[#28211d]">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[var(--app-muted)]">
        {description}
      </p>
    </div>
  );
}
