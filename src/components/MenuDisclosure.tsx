"use client";

import { type ReactNode, useEffect, useRef } from "react";

/**
 * A dropdown menu built on <details>, so it opens and closes without JavaScript.
 * The button shows "Meny" with a ☰ icon when closed and "Stäng" with a ✕ when open.
 * Once hydrated it also closes on a tap outside, on Escape, when focus leaves it,
 * and when a link inside it is followed (the header stays mounted across navigations).
 */
export function MenuDisclosure({
  className = "",
  summaryClassName = "",
  children,
}: {
  className?: string;
  summaryClassName?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const details = ref.current;
    if (!details) return;
    const close = () => {
      details.open = false;
    };
    const onPointerDown = (event: PointerEvent) => {
      if (details.open && !details.contains(event.target as Node)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !details.open) return;
      close();
      details.querySelector("summary")?.focus();
    };
    const onClick = (event: MouseEvent) => {
      if ((event.target as Element).closest("a")) close();
    };
    const onFocusOut = (event: FocusEvent) => {
      const next = event.relatedTarget as Node | null;
      if (next && !details.contains(next)) close();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    details.addEventListener("click", onClick);
    details.addEventListener("focusout", onFocusOut);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      details.removeEventListener("click", onClick);
      details.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  return (
    <details ref={ref} className={`group ${className}`}>
      <summary
        className={`flex cursor-pointer list-none items-center gap-2 select-none [&::-webkit-details-marker]:hidden ${summaryClassName}`}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-4">
          <path className="group-open:hidden" d="M4 7h16M4 12h16M4 17h16" />
          <path className="hidden group-open:inline" d="M6 6l12 12M18 6 6 18" />
        </svg>
        <span className="group-open:hidden">Meny</span>
        <span className="hidden group-open:inline">Stäng</span>
      </summary>
      {children}
    </details>
  );
}
