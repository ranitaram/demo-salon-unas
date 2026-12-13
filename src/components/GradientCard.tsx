import type { ReactNode } from "react";

interface GradientCardProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
}

export default function GradientCard({
  children,
  className = "",
  as: Tag = "div",
}: GradientCardProps) {
  return (
    <Tag
      className={`relative overflow-hidden rounded-3xl border border-transparent bg-surface p-[1.5px] shadow-[0_18px_45px_-25px_var(--glow-rosa)] ${className}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent via-highlight to-brand opacity-90"
      />
      <div className="relative h-full rounded-[calc(1.5rem-1.5px)] bg-surface">
        {children}
      </div>
    </Tag>
  );
}
