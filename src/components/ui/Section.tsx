import type { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  bordered?: boolean;
}

export function Section({
  children,
  id,
  className = "",
  bordered = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-16 sm:py-20 lg:py-24 ${
        bordered ? "border-t border-border" : ""
      } ${className}`}
    >
      {children}
    </section>
  );
}
