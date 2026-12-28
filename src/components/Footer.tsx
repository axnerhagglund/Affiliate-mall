import Link from "next/link";
import { STATISTICS_PATH, statistics } from "@/lib/nav";
import { site } from "@/config/sites";
import { getArticlesInCategory, getVisibleCategories } from "@/lib/content";
import { siteHasAffiliateLinks } from "@/lib/products";
import { pick, style } from "@/lib/style";

/** Colours and type for the footer in each design style. */
const look = pick({
  naturlig: {
    footer: "mt-auto border-t border-line bg-surface/70",
    name: "font-display text-lg font-semibold text-brand-dark",
    text: "text-muted",
    heading: "text-xs font-semibold uppercase tracking-[0.14em] text-ink",
    link: "text-muted hover:text-brand-dark",
    count: "text-muted/70",
    rule: "border-t border-line",
  },
  modern: {
    footer: "mt-auto overflow-hidden border-t border-ink bg-ink text-white",
    name: "font-display text-lg font-extrabold uppercase tracking-wide text-white",
    text: "text-white/70",
    heading: "font-mono text-xs uppercase tracking-wider text-white/55",
    link: "text-white/80 hover:text-[var(--accent)]",
    count: "font-mono text-white/40",
    rule: "border-t border-white/15",
  },
  magasin: {
    footer: "mt-auto border-t-[3px] border-double border-ink",
    name: "font-display text-4xl text-ink",
    text: "italic text-muted",
    heading: "style-label text-ink",
    link: "text-muted hover:text-brand-dark",
    count: "text-muted/70",
    rule: "border-t border-line",
  },
  nordisk: {
    footer: "mt-auto bg-surface",
    name: "font-display text-3xl text-ink",
    text: "text-muted",
    heading: "text-sm font-medium text-ink",
    link: "text-muted hover:text-ink",
    count: "text-muted/60",
    rule: "border-t border-line",
  },
  skog: {
    footer: "mt-auto rounded-tr-[6rem] border-r border-t border-line bg-page",
    name: "text-xl font-bold text-brand-dark",
    text: "text-muted",
    heading: "font-semibold text-brand-dark",
    link: "text-ink/80 hover:text-brand-dark",
    count: "text-muted/60",
    rule: "border-t border-line",
  },
  utomhus: {
    footer: "topo mt-auto border-t-4 border-[var(--accent)] bg-ink text-page",
    name: "font-display text-3xl font-extrabold uppercase text-page",
    text: "text-page/70",
    heading: "style-label text-[var(--accent)]",
    link: "text-page/80 hover:text-[var(--accent)]",
    count: "font-mono text-page/45",
    rule: "border-t border-page/15",
  },
});

export function Footer() {
  return (
    <footer className={look.footer}>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Link href="/" className={look.name}>
            {site.siteName}
          </Link>
          <p className={`mt-2 max-w-sm text-sm ${look.text}`}>{site.description}</p>
        </div>
        <nav aria-labelledby="footer-categories">
          <h2 id="footer-categories" className={look.heading}>
            Kategorier
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {getVisibleCategories().map((category) => (
              <li key={category.slug}>
                <Link href={`/${category.slug}`} className={look.link}>
                  {category.title}
                  <span className={`ml-2 text-xs ${look.count}`}>{getArticlesInCategory(category.slug).length}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="footer-about">
          <h2 id="footer-about" className={look.heading}>
            Om sajten
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/om-oss" className={look.link}>
                Om oss
              </Link>
            </li>
            {statistics && (
              <li>
                <Link href={STATISTICS_PATH} className={look.link}>
                  {statistics.navLabel}
                </Link>
              </li>
            )}
            <li>
              <Link href="/integritetspolicy" className={look.link}>
                Integritetspolicy
              </Link>
            </li>
            <li>
              <Link href="/affiliate" className={look.link}>
                Affiliate-information
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className={look.rule}>
        <div className={`mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs md:flex-row md:justify-between ${look.text}`}>
          <p>
            © {site.foundedYear} {site.siteName}. Alla rättigheter förbehållna.
          </p>
          {siteHasAffiliateLinks() && (
            <p>
              {site.affiliateDisclosure}{" "}
              <Link href="/affiliate" className="underline hover:text-brand-dark">
                Så tjänar sajten pengar
              </Link>
            </p>
          )}
        </div>
      </div>
      {style === "modern" && (
        <p
          aria-hidden="true"
          className="-mb-[0.18em] select-none whitespace-nowrap px-4 text-center font-display text-[13vw] font-extrabold uppercase leading-none text-white/[0.07] [font-stretch:125%]"
        >
          {site.siteName}
        </p>
      )}
    </footer>
  );
}
