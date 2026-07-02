import type { StatusTone } from "@/lib/types";

const toneClasses: Record<StatusTone, string> = {
  positive: "border-[#7f8d62]/25 bg-[#dfe8d2] text-[#34402c]",
  neutral: "border-[#bca98d]/28 bg-[#efe4d6] text-[#5e4c3c]",
  caution: "border-[#d69a58]/28 bg-[#f0d3a6] text-[#5c3418]",
  info: "border-[#bdb5a8]/32 bg-[#e6ded3] text-[#4f4740]",
};

type StatusBadgeProps = {
  tone: StatusTone;
  children: React.ReactNode;
};

export default function StatusBadge({ tone, children }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${toneClasses[tone]}`}
    >
      {children}
    </span>
  );
}
