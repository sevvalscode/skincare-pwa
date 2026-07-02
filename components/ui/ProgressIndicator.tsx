type ProgressIndicatorProps = {
  value: number;
  label: string;
};

export default function ProgressIndicator({
  value,
  label,
}: ProgressIndicatorProps) {
  const safeValue = Math.min(Math.max(value, 0), 100);

  return (
    <div>
      <div className="flex items-center justify-between gap-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#7b6756]">
        <span>{label}</span>
        <span>{safeValue}%</span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#eadbca]">
        <div
          className="h-full rounded-full bg-[#d6ad73] transition-all"
          style={{ width: `${safeValue}%` }}
        />
      </div>
    </div>
  );
}
