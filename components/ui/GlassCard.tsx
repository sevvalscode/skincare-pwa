import type { ReactNode } from "react";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "section";
};

export default function GlassCard({
  children,
  className = "",
  as: Tag = "div",
}: GlassCardProps) {
  return (
    <Tag
      className={`rounded-[var(--app-radius)] border border-[var(--app-border)] bg-[var(--app-panel)] shadow-[var(--app-shadow)] backdrop-blur-xl ${className}`}
    >
      {children}
    </Tag>
  );
}
