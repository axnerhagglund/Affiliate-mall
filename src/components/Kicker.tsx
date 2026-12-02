import type { ReactNode } from "react";

/** Small label above a section heading: upper case, mono or small caps depending on the style. */
export function Kicker({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`style-label text-brand-dark ${className}`}>{children}</p>;
}
