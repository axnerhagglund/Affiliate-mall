import Link from "next/link";
import { getCategory, site } from "@/config/sites";
import { type Doc, getArticlesInCategory, getVisibleCategories } from "@/lib/content";
import { ArticleCard } from "./ArticleCard";
import { Hero } from "./Hero";
import { Picture } from "./Picture";

/** A section head in the studio style: a black rule, the title, a short line and an outlined pill. */
function SectionHead({ id, title, text, href, label }: { id: string; title: string; text: string; href?: string; label?: string }) {
  return (
    <div className="grid gap-4 border-t border-ink pt-6 md:grid-cols-[1fr_1fr_auto] md:items-start">
      <h2 id={id} className="scroll-mt-24 font-display text-3xl text-ink">
        {title}
      </h2>
      <p className="max-w-sm text-[0.95rem] text-ink">{text}</p>
      {href && label && (
        <Link href={href} className="justify-self-start rounded-full border border-ink px-5 py-2 text-ink transition hover:bg-ink hover:text-page md:justify-self-end">
          {label}
        </Link>
      )}
    </div>
  );
}

/** Category names in large type, scrolling sideways. Decorative: the same links are in the menu and below. */
function CategoryMarquee() {
  const names = getVisibleCategories().map((category) => category.title);
  if (names.length === 0) return null;
  const line = [...names, site.pillar.navLabel];
  const run = (key: string) => (
    <span key={key} className="flex shrink-0 items-center">
      {line.map((name, index) => (
        <span key={`${key}-${index}`} className="flex items-center">
          <span className="px-6">{name}</span>
          <span aria-hidden="true">—</span>
        </span>
      ))}
    </span>
  );
  return (
    <div aria-hidden="true" className="overflow-hidden py-14 md:py-20">
      <div className="marquee whitespace-nowrap font-display text-6xl font-medium tracking-[-0.04em] text-ink md:text-8xl">
        {run("a")}
        {run("b")}
      </div>
    </div>
  );
}

/** A large card: the image, then the title on the left and the category on the right. */
function CaseCard({ doc, sizes }: { doc: Doc; sizes: string }) {
  const category = doc.category ? getCategory(doc.category) : undefined;
  return (
    <article className="group relative">
      <div className="overflow-hidden bg-surface">
        <Picture src={doc.frontmatter.image} alt="" aspect="aspect-[4/3]" className="rounded-none transition duration-700 group-hover:scale-[1.02]" sizes={sizes} />
      </div>
      <div className="mt-2 flex items-baseline justify-between gap-4 text-[0.95rem]">
        <h3 className="text-ink">
          <Link href={doc.href} className="after:absolute after:inset-0">
            {doc.frontmatter.title}
          </Link>
        </h3>
        <span className="shrink-0 text-muted">{category?.title ?? site.pillar.navLabel}</span>
      </div>
    </article>
  );
}

/** The start page in the studio style: hero, a scrolling category line and ruled sections. */
export function StudioHome({ featured, latest }: { featured: Doc[]; latest: Doc[] }) {
  const categories = getVisibleCategories();
  return (
    <>
      <Hero />
      <CategoryMarquee />

      {featured.length > 0 && (
        <section aria-labelledby="featured" className="mx-auto max-w-6xl px-4 pb-20">
          <SectionHead id="featured" title="Utvalda guider" text={`Guiderna om ${site.topic} som är bra att börja med.`} href="#latest" label="Se alla guider" />
          <div className="mt-10 grid gap-x-7 gap-y-12 md:grid-cols-2">
            {featured.map((doc) => (
              <CaseCard key={doc.href} doc={doc} sizes="(min-width: 768px) 50vw, 100vw" />
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="categories" className="mx-auto max-w-6xl px-4 pb-20">
        <SectionHead id="categories" title={`Allt om ${site.topic}`} text="Välj ett område och läs vidare." href={`/${site.pillar.slug}`} label={site.pillar.navLabel} />
        <ul className="mt-6 grid md:grid-cols-3">
          {categories.map((category) => {
            const count = getArticlesInCategory(category.slug).length;
            return (
              <li key={category.slug} className="border-b border-line">
                <Link href={`/${category.slug}`} className="group flex items-baseline justify-between gap-4 py-6 pr-6">
                  <span className="font-display text-2xl text-ink transition group-hover:text-muted">{category.title}</span>
                  <span className="text-sm text-muted">{count === 1 ? "1 artikel" : `${count} artiklar`}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {latest.length > 0 && (
        <section aria-labelledby="latest" className="mx-auto max-w-6xl px-4 pb-24">
          <SectionHead id="latest" title="Senaste artiklarna" text="Det senaste på sajten." />
          <div className="mt-10 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((doc) => (
              <ArticleCard key={doc.href} doc={doc} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

