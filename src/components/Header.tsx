import Link from "next/link";
import { Suspense } from "react";
import { site } from "@/config/sites";
import { getVisibleCategories } from "@/lib/content";
import { headerCta, mainNavItems, statistics, STATISTICS_PATH } from "@/lib/nav";
import { pick, style } from "@/lib/style";
import { MenuDisclosure } from "./MenuDisclosure";
import { type NavItem, NavLinks, NavLinksFallback } from "./NavLinks";

/** Header in the site's design style. Every style shows all categories, in a disclosure on small screens. */
export function Header() {
  if (style === "magasin") return <MagasinHeader />;
  const modern = style === "modern";
  return (
    <header className={pick({ naturlig: "sticky top-0 z-30 border-b border-line bg-page/95 backdrop-blur", modern: "sticky top-0 z-30 border-b border-ink bg-surface/95 backdrop-blur", magasin: "" })}>
      {modern && <div aria-hidden="true" className="h-1 bg-brand" />}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Logo />
        <nav aria-label="Huvudmeny" className="hidden lg:block">
          <ul className={modern ? "flex items-center gap-6 font-mono text-xs uppercase tracking-wider" : "flex items-center gap-6 text-sm font-medium"}>
            <MainLinks />
            <li className="border-l border-line pl-4">
              <CtaLink />
            </li>
          </ul>
        </nav>
        <MobileMenu />
      </div>
    </header>
  );
}

/** Magasin: a centred masthead with the menu on a ruled line below; not sticky. */
function MagasinHeader() {
  return (
    <header className="border-b border-ink bg-page">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between gap-4 py-4 lg:hidden">
          <Logo />
          <MobileMenu />
        </div>
        <div className="hidden py-7 text-center lg:block">
          <p className="style-label text-muted">Guider om {site.topic}</p>
          <Link href="/" className="mt-1 inline-block font-display text-5xl tracking-tight text-ink hover:text-brand-dark">
            {site.siteName}
          </Link>
        </div>
      </div>
      <nav aria-label="Huvudmeny" className="hidden border-t-[3px] border-double border-ink lg:block">
        <ul className="mx-auto flex max-w-6xl items-center justify-center gap-8 px-4 py-2.5 text-[0.95rem]">
          <MainLinks />
          <li className="border-l border-line pl-6">
            <CtaLink />
          </li>
        </ul>
      </nav>
    </header>
  );
}

function Logo() {
  if (style === "modern") {
    return (
      <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-extrabold uppercase tracking-wide text-ink">
        <span aria-hidden="true" className="grid size-6 place-items-center bg-brand font-mono text-[0.7rem] text-white">
          {site.siteName.charAt(0)}
        </span>
        {site.siteName}
      </Link>
    );
  }
  return (
    <Link href="/" className={pick({ naturlig: "font-display text-xl font-semibold text-brand-dark", modern: "", magasin: "font-display text-2xl text-ink" })}>
      {site.siteName}
    </Link>
  );
}

function MainLinks() {
  const items: NavItem[] = mainNavItems();
  return (
    <Suspense fallback={<NavLinksFallback items={items} />}>
      <NavLinks items={items} />
    </Suspense>
  );
}

function CtaLink() {
  const cta = headerCta();
  return (
    <Link
      href={cta.href}
      className={pick({
        naturlig: "rounded-lg bg-brand px-4 py-2 font-semibold text-white hover:bg-brand-dark",
        modern: "rounded-md bg-ink px-4 py-2 font-semibold text-white hover:bg-brand",
        magasin: "font-semibold text-brand-dark underline decoration-2 underline-offset-[6px] hover:text-ink",
      })}
    >
      {cta.label}
    </Link>
  );
}

/** The menu on small screens: the guide, every category with its description, and the call to action. */
function MobileMenu() {
  const categories = getVisibleCategories();
  const cta = headerCta();
  return (
    <MenuDisclosure
      className="relative lg:hidden"
      summaryClassName="rounded-lg border border-line bg-surface px-3 py-2 text-sm font-medium group-open:border-ink group-open:bg-brand-soft"
    >
      <nav aria-label="Huvudmeny" className="absolute right-0 top-full z-20 mt-2 w-80 rounded-xl border border-line bg-surface p-3 shadow-lg">
        <ul className="space-y-1 text-sm">
          <li>
            <Link href={`/${site.pillar.slug}`} className="block rounded-md px-3 py-2 font-semibold hover:bg-brand-soft">
              {site.pillar.navLabel}
            </Link>
          </li>
          {categories.map((category) => (
            <li key={category.slug}>
              <Link href={`/${category.slug}`} className="block rounded-md px-3 py-2 hover:bg-brand-soft">
                <span className="block font-semibold text-ink">{category.title}</span>
                <span className="mt-0.5 block text-muted">{category.description}</span>
              </Link>
            </li>
          ))}
          {statistics && (
            <li>
              <Link href={STATISTICS_PATH} className="block rounded-md px-3 py-2 font-semibold hover:bg-brand-soft">
                {statistics.navLabel}
              </Link>
            </li>
          )}
          <li className="pt-1">
            <Link
              href={cta.href}
              className={`block rounded-lg px-3 py-2 text-center font-semibold text-white ${style === "naturlig" ? "bg-brand" : "bg-ink"}`}
            >
              {cta.label}
            </Link>
          </li>
        </ul>
      </nav>
    </MenuDisclosure>
  );
}
