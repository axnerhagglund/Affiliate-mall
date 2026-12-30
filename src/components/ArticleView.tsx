import Link from "next/link";
import { BREEDER_MAP_PATH, breederMap } from "@/lib/nav";
import { site, getCategory } from "@/config/sites";
import { type Doc, getRelated, lastModified } from "@/lib/content";
import { renderMdx } from "@/lib/mdx";
import { hasAffiliateOffers, productIdsIn } from "@/lib/products";
import { articleJsonLd } from "@/lib/seo";
import { formatDate } from "@/lib/site";
import { style } from "@/lib/style";
import { ArticleCard } from "./ArticleCard";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { Callout } from "./Callout";
import { Cta } from "./Cta";
import { Faq } from "./Faq";
import { JsonLd } from "./JsonLd";
import { Picture } from "./Picture";
import { Toc } from "./Toc";

/** Articles longer than this get a table of contents. */
const TOC_MIN_WORDS = 1500;

/** The article template, shared by category articles, top-level articles and the site guide. */
export async function ArticleView({ doc }: { doc: Doc }) {
  const { frontmatter } = doc;
  const category = doc.category ? getCategory(doc.category) : undefined;
  const crumbs: Crumb[] = [
    ...(category ? [{ name: category.title, href: `/${category.slug}` }] : []),
    { name: frontmatter.title, href: doc.href },
  ];
  const content = await renderMdx(doc.body, { slug: doc.slug, href: doc.href, faq: frontmatter.faq });
  const related = frontmatter.type === "pillar" ? [] : getRelated(doc);
  const modified = lastModified(doc);

  return (
    <article className="mx-auto max-w-3xl px-4 pt-8">
      <Breadcrumbs items={crumbs} />
      <ArticleHeader doc={doc} label={category?.title ?? site.pillar.navLabel} />

      {doc.hasProducts && hasAffiliateOffers(productIdsIn(doc.body)) && (
        <p className="mt-6 rounded-lg bg-brand-soft px-4 py-3 text-sm text-ink">
          {site.affiliateDisclosure}{" "}
          <Link href="/affiliate" className="underline">
            Så fungerar annonslänkarna
          </Link>
          .
        </p>
      )}
      {category?.disclaimer && (
        <Callout type="expert">
          <p>{site.disclaimer.text}</p>
        </Callout>
      )}

      {doc.wordCount > TOC_MIN_WORDS && doc.headings.length > 2 && <Toc headings={doc.headings} />}

      <div className="prose mt-8">{content}</div>

      {!doc.body.includes("<FAQ") && <Faq items={frontmatter.faq} />}

      {frontmatter.sources.length > 0 && (
        <section aria-labelledby="sources" className="mt-12 border-t border-line pt-6">
          <h2 id="sources" className="font-display text-xl font-semibold text-ink">
            Källor
          </h2>
          <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-muted">
            {frontmatter.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} className="underline underline-offset-2 hover:text-brand-dark" rel="noopener">
                  {source.name}
                </a>
              </li>
            ))}
          </ol>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related" className="mt-16">
          <h2 id="related" className="font-display text-2xl font-semibold text-ink">
            Du kanske också gillar
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((other) => (
              <ArticleCard key={other.href} doc={other} />
            ))}
          </div>
        </section>
      )}

      {breederMap ? (
        <Cta title={breederMap.cta.title} text={breederMap.cta.text} href={BREEDER_MAP_PATH} label={breederMap.cta.label} />
      ) : (
        <Cta title={site.mainCta.title} text={site.mainCta.text} href={site.mainCta.href} label={site.mainCta.label} />
      )}

      <JsonLd
        data={articleJsonLd({
          path: doc.href,
          headline: frontmatter.title,
          description: frontmatter.description,
          published: frontmatter.published,
          modified,
          image: frontmatter.image,
        })}
      />
    </article>
  );
}

/** "Publicerad … · Uppdaterad … · Av …" under the article title. */
function ArticleMeta({ doc, className }: { doc: Doc; className: string }) {
  const { frontmatter } = doc;
  return (
    <p className={className}>
      Publicerad <time dateTime={frontmatter.published}>{formatDate(frontmatter.published)}</time>
      {frontmatter.updated && frontmatter.updated !== frontmatter.published && (
        <>
          {" · "}Uppdaterad <time dateTime={frontmatter.updated}>{formatDate(frontmatter.updated)}</time>
        </>
      )}
      {" · "}Av{" "}
      <Link href="/om-oss" rel="author" className="underline underline-offset-2 hover:text-brand-dark">
        {site.organization.author}
      </Link>
    </p>
  );
}

/** Title, lead, image and byline in the site's design style. */
function ArticleHeader({ doc, label }: { doc: Doc; label: string }) {
  const { frontmatter } = doc;
  const image = <Picture src={frontmatter.image} alt={frontmatter.imageAlt ?? ""} priority className="rounded-none" />;

  if (style === "modern") {
    const minutes = Math.max(1, Math.round(doc.wordCount / 200));
    return (
      <>
        <p className="mt-6 flex flex-wrap gap-x-4 font-mono text-xs uppercase tracking-wider text-muted">
          <span className="text-brand-dark">{label}</span>
          <span>{minutes} min läsning</span>
        </p>
        <h1 className="mt-3 hyphens-auto break-words md:hyphens-manual font-display text-[2rem] font-extrabold sm:text-4xl leading-[1.03] text-ink md:text-6xl">{frontmatter.title}</h1>
        <p className="mt-5 border-l-2 border-brand pl-4 text-lg text-muted">{frontmatter.lead}</p>
        <div className="mt-8 border border-ink">{image}</div>
        <ArticleMeta doc={doc} className="mt-3 font-mono text-xs uppercase tracking-wider text-muted" />
      </>
    );
  }

  if (style === "lekfull") {
    return (
      <>
        <p className="mt-7">
          <span className="inline-block -rotate-2 rounded-full bg-[var(--accent)] px-4 py-1.5 text-sm font-extrabold text-ink">{label}</span>
        </p>
        <h1 className="mt-5 hyphens-auto break-words md:hyphens-manual font-display text-5xl text-ink md:text-7xl">{frontmatter.title}</h1>
        <p className="mt-5 text-lg font-semibold text-muted">{frontmatter.lead}</p>
        <div className="mt-8 overflow-hidden rounded-[2rem] shadow-md">{image}</div>
        <ArticleMeta doc={doc} className="mt-4 text-sm font-semibold text-muted" />
      </>
    );
  }

  if (style === "exklusiv") {
    return (
      <>
        <header className="mt-10 text-center">
          <p className="style-label">{label}</p>
          <h1 className="mt-5 hyphens-auto break-words md:hyphens-manual font-display text-5xl font-light leading-[1.05] text-ink md:text-7xl">{frontmatter.title}</h1>
          <p className="mx-auto mt-6 max-w-2xl font-display text-2xl italic leading-snug text-muted">{frontmatter.lead}</p>
          <ArticleMeta doc={doc} className="mt-6 text-[0.7rem] uppercase tracking-[0.2em] text-muted" />
        </header>
        <div className="relative mt-10">
          <div aria-hidden="true" className="absolute -inset-3 border border-[color-mix(in_srgb,var(--accent)_45%,transparent)]" />
          <div className="relative">{image}</div>
        </div>
      </>
    );
  }

  if (style === "bento") {
    return (
      <>
        <div className="mt-6 rounded-[2rem] bg-surface p-7 shadow-sm md:p-9">
          <span className="rounded-full bg-page px-3 py-1 text-xs font-bold text-ink">{label}</span>
          <h1 className="mt-5 hyphens-auto break-words md:hyphens-manual font-display text-4xl leading-[1.05] text-ink md:text-5xl">{frontmatter.title}</h1>
          <p className="mt-4 text-lg text-muted">{frontmatter.lead}</p>
          <ArticleMeta doc={doc} className="mt-5 text-sm font-semibold text-muted" />
        </div>
        <div className="mt-3 overflow-hidden rounded-[1.75rem]">{image}</div>
      </>
    );
  }

  if (style === "retro") {
    return (
      <>
        <p className="mt-7">
          <span className="style-label inline-flex items-center gap-2 rounded-full border-2 border-ink bg-surface px-4 py-1.5 text-ink">
            <span aria-hidden="true" className="size-2.5 rounded-full bg-brand" />
            {label}
          </span>
        </p>
        <h1 className="mt-5 hyphens-auto break-words md:hyphens-manual font-display text-5xl leading-[1.02] text-ink md:text-6xl">{frontmatter.title}</h1>
        <p className="mt-5 text-lg text-muted">{frontmatter.lead}</p>
        <div className="mt-8 overflow-hidden rounded-t-[3rem] border-2 border-ink">{image}</div>
        <ArticleMeta doc={doc} className="mt-4 text-sm text-muted" />
      </>
    );
  }

  if (style === "glas") {
    return (
      <>
        <div className="glass mt-6 rounded-[2rem] p-7 md:p-9">
          <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-ink">{label}</span>
          <h1 className="mt-5 hyphens-auto break-words md:hyphens-manual font-display text-4xl leading-[1.05] text-ink md:text-5xl">{frontmatter.title}</h1>
          <p className="mt-4 text-lg text-muted">{frontmatter.lead}</p>
          <ArticleMeta doc={doc} className="mt-5 text-sm text-muted" />
        </div>
        <div className="mt-4 overflow-hidden rounded-[1.75rem]">{image}</div>
      </>
    );
  }

  if (style === "studio") {
    return (
      <>
        <p className="mt-8 text-sm text-muted">{label}</p>
        <h1 className="mt-3 hyphens-auto break-words font-display text-[2.6rem] leading-[1.02] text-ink md:text-7xl md:hyphens-manual">{frontmatter.title}</h1>
        <p className="mt-6 text-2xl font-medium leading-snug tracking-[-0.02em] text-ink/80">{frontmatter.lead}</p>
        <ArticleMeta doc={doc} className="mt-6 text-sm text-muted" />
        <div className="mt-10">{image}</div>
      </>
    );
  }

  if (style === "skog") {
    return (
      <>
        <p className="mt-6">
          <span className="rounded-full bg-brand-soft px-3 py-1 text-sm font-medium text-brand-dark">{label}</span>
        </p>
        <h1 className="mt-5 hyphens-auto break-words font-display text-4xl leading-[1.08] text-brand-dark md:text-5xl md:hyphens-manual">{frontmatter.title}</h1>
        <p className="mt-5 text-lg text-muted">{frontmatter.lead}</p>
        <div className="mt-8 overflow-hidden rounded-xl">{image}</div>
        <ArticleMeta doc={doc} className="mt-4 text-sm text-muted" />
      </>
    );
  }

  if (style === "nordisk") {
    return (
      <>
        <p className="mt-10 text-sm text-muted">{label}</p>
        <h1 className="mt-3 hyphens-auto break-words font-display text-4xl leading-[1.08] text-ink md:text-6xl md:hyphens-manual">{frontmatter.title}</h1>
        <p className="mt-6 text-xl leading-relaxed text-muted">{frontmatter.lead}</p>
        <ArticleMeta doc={doc} className="mt-6 text-sm text-muted" />
        <div className="mt-10 overflow-hidden rounded-md">{image}</div>
      </>
    );
  }

  if (style === "utomhus") {
    return (
      <>
        <p className="mt-6 inline-flex items-center gap-2 bg-ink px-2.5 py-1 font-mono text-sm font-bold uppercase tracking-[0.16em] text-page">
          <span aria-hidden="true" className="text-[var(--accent)]">
            ▲
          </span>
          {label}
        </p>
        <h1 className="mt-4 hyphens-auto break-words font-display text-5xl font-extrabold uppercase leading-[0.92] text-ink md:text-7xl md:hyphens-manual">
          {frontmatter.title}
        </h1>
        <p className="mt-5 border-l-4 border-[var(--accent)] pl-4 text-lg text-muted">{frontmatter.lead}</p>
        <div className="mt-8 border-2 border-ink shadow-[6px_6px_0_0_var(--ink)]">{image}</div>
        <ArticleMeta doc={doc} className="mt-4 font-mono text-sm font-semibold uppercase tracking-[0.1em] text-muted" />
      </>
    );
  }

  if (style === "magasin") {
    return (
      <>
        <header className="mt-8 text-center">
          <p className="style-label text-brand-dark">{label}</p>
          <h1 className="mt-2 hyphens-auto break-words md:hyphens-manual font-display text-4xl leading-[1.05] tracking-tight text-ink md:text-6xl">{frontmatter.title}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-xl italic leading-relaxed text-muted">{frontmatter.lead}</p>
          <ArticleMeta doc={doc} className="mt-5 text-sm text-muted" />
        </header>
        <div className="mt-8 border-y-[3px] border-double border-ink py-2">{image}</div>
      </>
    );
  }

  return (
    <>
      <h1 className="mt-6 font-display text-4xl font-semibold leading-tight text-ink md:text-5xl">{frontmatter.title}</h1>
      <p className="mt-4 text-lg text-muted">{frontmatter.lead}</p>
      <Picture src={frontmatter.image} alt={frontmatter.imageAlt ?? ""} priority className="mt-8" />
      <ArticleMeta doc={doc} className="mt-4 text-sm text-muted" />
    </>
  );
}
