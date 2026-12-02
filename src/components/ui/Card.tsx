import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}

export function Card({
  children,
  className = "",
  interactive = false,
}: CardProps) {
  return (
    <div
      className={`rounded-lg border border-border bg-surface p-6 ${
        interactive
          ? "transition-colors duration-200 hover:border-accent-border hover:bg-surface-elevated"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
