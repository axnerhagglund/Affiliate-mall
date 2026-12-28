import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/sites";
import { getVisibleCategories } from "@/lib/content";
import { headerCta } from "@/lib/nav";
import { style } from "@/lib/style";
import { Chevron } from "./Chevron";

/** The hero title with the configured part in the accent style of the design. */
function HeroTitle({ highlightClass }: { highlightClass: string }) {
  const { title, highlight } = site.hero;
  const at = highlight ? title.indexOf(highlight) : -1;
  if (!highlight || at < 0) return <>{title}</>;
  return (
    <>
      {title.slice(0, at)}
      <span className={highlightClass}>{highlight}</span>
      {title.slice(at + highlight.length)}
    </>
  );
}

/** The pillar link and, when it differs, the header call to action. */
function heroLinks() {
  const secondary = headerCta();
  const primary = { href: `/${site.pillar.slug}`, label: site.pillar.navLabel };
  return {
    primary,
    secondary: secondary.href === primary.href ? null : secondary,
  };
}

/** The start page hero in the site's design style. */
export function Hero() {
  if (style === "modern") return <ModernHero />;
  if (style === "magasin") return <MagasinHero />;
  if (style === "nordisk") return <NordiskHero />;
  if (style === "utomhus") return <UtomhusHero />;
  if (style === "skog") return <SkogHero />;
  if (style === "studio") return <StudioHero />;
  return <NaturligHero />;
}

/** Naturlig: full-bleed photo with the text on a dark gradient. */
function NaturligHero() {
  const { primary, secondary } = heroLinks();
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      {site.hero.image ? (
        <Image
          src={site.hero.image}
          alt={site.hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
          style={{ objectPosition: `${site.hero.imageFocusX ?? 50}% 50%` }}
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-gradient-to-br from-brand-dark via-ink to-ink"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/45 to-black/10"
      />
      <div className="mx-auto max-w-6xl px-4 py-24 md:py-32">
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
          <span aria-hidden="true" className="h-px w-8 bg-[var(--accent)]" />
          {site.siteName}
        </p>
        <h1 className="mt-5 max-w-2xl font-display text-4xl font-semibold leading-tight md:text-6xl">
          <HeroTitle highlightClass="text-[var(--accent)]" />
        </h1>
        <p className="mt-6 max-w-xl text-lg text-white/85">{site.hero.lead}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={primary.href}
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark"
          >
            {primary.label} <Chevron />
          </Link>
          {secondary && (
            <Link
              href={secondary.href}
              className="rounded-lg border border-white/30 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur hover:bg-white/20"
            >
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

/** Modern: split layout, framed figure and a numbered index of the categories. */
function ModernHero() {
  const { primary, secondary } = heroLinks();
  const categories = getVisibleCategories().slice(0, 4);
  return (
    <section className="border-b border-ink bg-surface">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 md:py-20 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="style-label flex items-center gap-3 text-brand-dark">
            <span
              aria-hidden="true"
              className="inline-block size-2.5 bg-[var(--accent)] ring-1 ring-ink"
            />
            {site.siteName} / {site.pillar.guideName}
          </p>
          <h1 className="mt-6 hyphens-auto break-words md:hyphens-manual font-display text-4xl font-extrabold leading-[0.98] text-ink sm:text-5xl md:text-7xl">
            <HeroTitle highlightClass="bg-[linear-gradient(transparent_62%,var(--accent)_62%,var(--accent)_92%,transparent_92%)] px-1" />
          </h1>
          <p className="mt-7 max-w-xl border-l-2 border-brand pl-4 text-lg text-muted">
            {site.hero.lead}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href={primary.href}
              className="group inline-flex items-center gap-3 rounded-md bg-ink px-6 py-3.5 font-semibold text-white transition hover:bg-brand"
            >
              {primary.label}
              <span
                aria-hidden="true"
                className="font-mono transition group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
            {secondary && (
              <Link
                href={secondary.href}
                className="rounded-md border border-ink px-6 py-3.5 font-semibold text-ink hover:bg-brand-soft"
              >
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
        <figure>
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -right-3 h-full w-full border border-brand bg-brand-soft"
            />
            <div className="relative aspect-[16/11] overflow-hidden border border-ink bg-brand-soft lg:aspect-[4/5]">
              {site.hero.image ? (
                <Image
                  src={site.hero.image}
                  alt={site.hero.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                  style={{
                    objectPosition: `${site.hero.imageFocusX ?? 50}% 50%`,
                  }}
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[repeating-linear-gradient(135deg,color-mix(in_srgb,var(--brand)_14%,transparent)_0_2px,transparent_2px_16px)]"
                />
              )}
            </div>
          </div>
          <figcaption className="mt-6 flex justify-between font-mono text-xs uppercase tracking-wider text-muted">
            <span>Fig. 01</span>
            <span>{site.siteName}</span>
          </figcaption>
        </figure>
      </div>
      {categories.length > 0 && (
        <nav aria-label="Kategorier" className="border-t border-ink">
          <ol className="mx-auto grid max-w-6xl sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, index) => (
              <li
                key={category.slug}
                className="border-line max-sm:border-b sm:odd:border-r lg:border-r lg:last:border-r-0"
              >
                <Link
                  href={`/${category.slug}`}
                  className="group flex items-baseline gap-4 px-4 py-5 hover:bg-brand-soft"
                >
                  <span className="font-mono text-xs text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display font-bold text-ink group-hover:text-brand-dark">
                    {category.navLabel}
                  </span>
                  <span
                    aria-hidden="true"
                    className="ml-auto font-mono text-muted transition group-hover:translate-x-1 group-hover:text-brand-dark"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      )}
    </section>
  );
}

/** Magasin: a centred cover headline over a wide photograph, framed by rules. */
function MagasinHero() {
  const { primary, secondary } = heroLinks();
  return (
    <section className="border-b border-ink">
      <div className="mx-auto max-w-4xl px-4 pt-14 text-center md:pt-20">
        <p className="style-label text-brand-dark">
          <span aria-hidden="true">— </span>Guider om {site.topic}
          <span aria-hidden="true"> —</span>
        </p>
        <h1 className="mt-5 hyphens-auto break-words md:hyphens-manual font-display text-[2.5rem] leading-[1.03] tracking-tight text-ink md:text-7xl">
          <HeroTitle highlightClass="italic text-brand-dark" />
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-xl italic leading-relaxed text-muted">
          {site.hero.lead}
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          <Link
            href={primary.href}
            className="bg-ink px-7 py-3.5 font-semibold tracking-wide text-page hover:bg-brand-dark"
          >
            {primary.label}
          </Link>
          {secondary && (
            <Link
              href={secondary.href}
              className="font-semibold text-ink underline decoration-brand decoration-2 underline-offset-[6px] hover:text-brand-dark"
            >
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-6xl px-4 pb-10 md:mt-16">
        <div className="border-y-[3px] border-double border-ink py-2">
          <div className="relative aspect-[16/9] overflow-hidden bg-brand-soft md:aspect-[21/9]">
            {site.hero.image ? (
              <Image
                src={site.hero.image}
                alt={site.hero.imageAlt}
                fill
                priority
                sizes="(min-width: 1152px) 1120px, 100vw"
                className="object-cover"
                style={{
                  objectPosition: `${site.hero.imageFocusX ?? 50}% 50%`,
                }}
              />
            ) : (
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-br from-brand-soft to-brand/30"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Nordisk: a calm, light headline with lots of air, then the photograph large and quiet. */
function NordiskHero() {
  const { primary, secondary } = heroLinks();
  return (
    <section className="bg-page">
      <div className="mx-auto max-w-6xl px-4 pt-16 md:pt-28">
        <p className="style-label text-muted">{site.siteName}</p>
        <h1 className="mt-6 max-w-4xl hyphens-auto break-words font-display text-[2.6rem] leading-[1.04] text-ink md:text-7xl md:hyphens-manual">
          <HeroTitle highlightClass="text-brand-dark" />
        </h1>
        <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-end">
          <p className="max-w-xl text-lg leading-relaxed text-muted">{site.hero.lead}</p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 md:justify-end">
            <Link href={primary.href} className="rounded-full bg-ink px-7 py-3.5 font-medium text-white transition hover:bg-brand-dark">
              {primary.label}
            </Link>
            {secondary && (
              <Link href={secondary.href} className="group inline-flex items-center gap-2 font-medium text-ink">
                {secondary.label}
                <span aria-hidden="true" className="transition group-hover:translate-x-1">
                  →
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 md:pb-24 md:pt-16">
        <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-brand-soft md:aspect-[16/7]">
          {site.hero.image ? (
            <Image
              src={site.hero.image}
              alt={site.hero.imageAlt}
              fill
              priority
              sizes="(min-width: 1152px) 1120px, 100vw"
              className="object-cover"
              style={{ objectPosition: `${site.hero.imageFocusX ?? 50}% 50%` }}
            />
          ) : (
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-brand-soft via-page to-brand-soft" />
          )}
        </div>
      </div>
    </section>
  );
}

/** Utomhus: a dark full-bleed photograph with contour lines, a gear tag and a stencilled headline. */
function UtomhusHero() {
  const { primary, secondary } = heroLinks();
  const categories = getVisibleCategories().slice(0, 4);
  return (
    <section className="relative isolate overflow-hidden bg-ink text-page">
      {site.hero.image ? (
        <Image
          src={site.hero.image}
          alt={site.hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
          style={{ objectPosition: `${site.hero.imageFocusX ?? 50}% 50%` }}
        />
      ) : (
        <div aria-hidden="true" className="topo absolute inset-0 -z-20 bg-gradient-to-br from-brand-dark to-ink" />
      )}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/20" />
      <div className="mx-auto max-w-6xl px-4 pb-14 pt-24 md:pb-20 md:pt-40">
        <p className="inline-flex items-center gap-3 border-2 border-[var(--accent)] py-1.5 pl-2 pr-4 font-mono text-sm font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
          <span aria-hidden="true" className="size-3 rounded-full border-2 border-[var(--accent)]" />
          {site.siteName} / {site.pillar.guideName}
        </p>
        <h1 className="mt-6 max-w-4xl hyphens-auto break-words font-display text-5xl font-extrabold uppercase leading-[0.92] md:text-8xl md:hyphens-manual">
          <HeroTitle highlightClass="text-[var(--accent)]" />
        </h1>
        <p className="mt-6 max-w-xl text-lg text-page/80">{site.hero.lead}</p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Link
            href={primary.href}
            className="border-2 border-[var(--accent)] bg-[var(--accent)] px-7 py-3.5 font-bold uppercase tracking-wide text-ink transition hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_var(--page)]"
          >
            {primary.label}
          </Link>
          {secondary && (
            <Link href={secondary.href} className="border-2 border-page px-7 py-3.5 font-bold uppercase tracking-wide text-page hover:bg-page hover:text-ink">
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
      {categories.length > 0 && (
        <nav aria-label="Kategorier" className="border-t-2 border-page/20 bg-ink/80 backdrop-blur">
          <ul className="mx-auto flex max-w-6xl flex-wrap gap-x-8 gap-y-2 px-4 py-4 font-mono text-sm font-semibold uppercase tracking-[0.14em]">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link href={`/${category.slug}`} className="group inline-flex items-center gap-2 text-page/75 hover:text-[var(--accent)]">
                  <span aria-hidden="true" className="text-[var(--accent)]">
                    ▲
                  </span>
                  {category.navLabel}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </section>
  );
}

/** Skog: a full-bleed photograph under a soft dark veil, a bold headline and an accent button. */
function SkogHero() {
  const { primary, secondary } = heroLinks();
  return (
    <section className="relative isolate overflow-hidden bg-brand-dark text-page">
      {site.hero.image ? (
        <Image
          src={site.hero.image}
          alt={site.hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
          style={{ objectPosition: `${site.hero.imageFocusX ?? 50}% 50%` }}
        />
      ) : (
        <div aria-hidden="true" className="absolute inset-0 -z-20 bg-gradient-to-br from-brand-dark via-brand-dark to-ink" />
      )}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/45 to-black/15" />
      <div className="mx-auto max-w-6xl px-4 py-28 md:py-40">
        <h1 className="max-w-3xl hyphens-auto break-words font-display text-[2.6rem] leading-[1.05] md:text-6xl md:hyphens-manual">
          <HeroTitle highlightClass="" />
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-page/85">{site.hero.lead}</p>
        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
          <Link
            href={primary.href}
            className="rounded-md bg-[var(--accent)] px-7 py-3.5 font-semibold text-brand-dark transition hover:brightness-95"
          >
            {primary.label}
          </Link>
          {secondary && (
            <Link href={secondary.href} className="group inline-flex items-center gap-2 font-medium text-page">
              {secondary.label}
              <span aria-hidden="true" className="transition group-hover:translate-x-1">
                →
              </span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

/** Studio: a huge headline, the photograph full width with a pill on it, then the lead as a large statement. */
function StudioHero() {
  const { primary, secondary } = heroLinks();
  return (
    <section className="bg-page">
      <div className="mx-auto max-w-6xl px-4 pt-6 md:pt-10">
        <h1 className="max-w-5xl hyphens-auto break-words font-display text-[2.9rem] leading-[1] text-ink md:text-[6.25rem] md:hyphens-manual">
          <HeroTitle highlightClass="" />
        </h1>
        <div className="relative mt-10 aspect-[4/3] overflow-hidden bg-surface md:mt-14 md:aspect-[16/9]">
          {site.hero.image ? (
            <Image
              src={site.hero.image}
              alt={site.hero.imageAlt}
              fill
              priority
              sizes="(min-width: 1152px) 1120px, 100vw"
              className="object-cover"
              style={{ objectPosition: `${site.hero.imageFocusX ?? 50}% 50%` }}
            />
          ) : (
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-surface to-line" />
          )}
          <Link href={primary.href} className="absolute bottom-5 left-5 rounded-full bg-brand-dark px-6 py-3 text-white transition hover:opacity-85">
            {primary.label}
          </Link>
        </div>
        <div className="grid py-16 md:grid-cols-3 md:py-24">
          <div className="md:col-span-2 md:col-start-2">
            <p className="font-display text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-ink md:text-6xl">{site.hero.lead}</p>
            {secondary && (
              <Link href={secondary.href} className="mt-8 inline-block rounded-full border border-ink px-5 py-2 text-ink transition hover:bg-ink hover:text-page">
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
