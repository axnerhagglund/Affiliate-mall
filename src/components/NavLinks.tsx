"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type NavItem = { href: string; label: string };

/** Default look; a design style can pass its own (e.g. light links on a dark header). */
export const navLinkClasses = {
  base: "relative py-2 text-muted transition hover:text-ink",
  active: "text-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-[var(--accent)]",
};

type Classes = { base: string; active: string };

/** Header links with the current section underlined. */
export function NavLinks({ items, classes = navLinkClasses }: { items: NavItem[]; classes?: Classes }) {
  const { base, active: activeLine } = classes;
  const pathname = usePathname();
  return items.map((item) => {
    const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
    return (
      <li key={item.href}>
        <Link href={item.href} aria-current={active ? "page" : undefined} className={`${base} ${active ? activeLine : ""}`}>
          {item.label}
        </Link>
      </li>
    );
  });
}

/** The same links without the active state, shown while the pathname is unknown. */
export function NavLinksFallback({ items, classes = navLinkClasses }: { items: NavItem[]; classes?: Classes }) {
  const { base } = classes;
  return items.map((item) => (
    <li key={item.href}>
      <Link href={item.href} className={base}>
        {item.label}
      </Link>
    </li>
  ));
}
