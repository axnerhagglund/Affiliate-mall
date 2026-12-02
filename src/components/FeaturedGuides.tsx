import Link from "next/link";
import Image from "next/image";
import type { Doc } from "@/lib/content";
import { style } from "@/lib/style";
import { Chevron } from "./Chevron";

/** One lead guide and up to two more beside it, in the site's design style. */
export function FeaturedGuides({ docs }: { docs: Doc[] }) {
  const [main, ...rest] = docs;
  if (!main) return null;
  const others = rest.slice(0, 2);
  if (style === "modern") return <ModernFeatured main={main} others={others} />;
  if (style === "magasin") return <MagasinFeatured main={main} others={others} />;
  return <NaturligFeatured main={main} others={others} />;
}

type Props = { main: Doc; others: Doc[] };

function CoverImage({ doc, sizes }: { doc: Doc; sizes: string }) {
  return doc.frontmatter.image ? (
    <Image src={doc.frontmatter.image} alt="" fill sizes={sizes} className="object-cover" />
  ) : (
    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-brand to-brand-dark" />
  );
}

/** Naturlig: a dark photo card and two light text cards. */
function NaturligFeatured({ main, others }: Props) {
  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-2">
      <article className="group relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-2xl bg-brand-dark p-8 text-white shadow-sm">
        <div className="absolute inset-0 -z-10">
          <CoverImage doc={main} sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/60 to-black/20" />
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">Utvald guide</p>
        <h3 className="mt-2 font-display text-2xl font-semibold leading-snug md:text-3xl">
          <Link href={main.href} className="after:absolute after:inset-0">
            {main.frontmatter.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-2 text-white/85">{main.frontmatter.lead}</p>
        <p className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent)]">
          Läs guiden <Chevron />
        </p>
      </article>
      <div className="grid gap-6">
        {others.map((doc) => (
          <article
            key={doc.href}
            className="group relative flex items-center gap-4 rounded-2xl border border-line bg-surface p-6 shadow-sm transition hover:shadow-md"
          >
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">Utvald guide</p>
              <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                <Link href={doc.href} className="after:absolute after:inset-0 group-hover:text-brand-dark">
                  {doc.frontmatter.title}
                </Link>
              </h3>
              <p className="mt-2 line-clamp-2 text-sm text-muted">{doc.frontmatter.lead}</p>
            </div>
            <Chevron className="size-5 shrink-0 text-brand" />
          </article>
        ))}
      </div>
    </div>
  );
}

/** Modern: a photo beside a dark data panel, then numbered rows. */
function ModernFeatured({ main, others }: Props) {
  return (
    <div className="mt-8 border border-ink bg-surface">
      <article className="group relative grid md:grid-cols-[1.3fr_1fr]">
        <div className="relative min-h-64 border-b border-ink md:border-b-0 md:border-r">
          <CoverImage doc={main} sizes="(min-width: 768px) 55vw, 100vw" />
        </div>
        <div className="flex flex-col bg-ink p-7 text-white md:p-9">
          <p className="flex justify-between font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            <span>01 / Utvald</span>
            <span aria-hidden="true">●</span>
          </p>
          <h3 className="mt-6 font-display text-2xl font-bold leading-tight md:text-3xl">
            <Link href={main.href} className="after:absolute after:inset-0">
              {main.frontmatter.title}
            </Link>
          </h3>
          <p className="mt-3 line-clamp-3 text-white/75">{main.frontmatter.lead}</p>
          <p aria-hidden="true" className="mt-auto pt-6 font-mono text-sm uppercase tracking-wider text-[var(--accent)]">
            Läs guiden <span className="inline-block transition group-hover:translate-x-1">→</span>
          </p>
        </div>
      </article>
      {others.map((doc, index) => (
        <article key={doc.href} className="group relative grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 border-t border-ink px-5 py-5 hover:bg-brand-soft">
          <span className="font-mono text-sm text-muted">{String(index + 2).padStart(2, "0")}</span>
          <div>
            <h3 className="font-display text-lg font-bold text-ink">
              <Link href={doc.href} className="after:absolute after:inset-0">
                {doc.frontmatter.title}
              </Link>
            </h3>
            <p className="mt-1 line-clamp-1 text-sm text-muted">{doc.frontmatter.lead}</p>
          </div>
          <span aria-hidden="true" className="font-mono text-muted transition group-hover:translate-x-1 group-hover:text-brand-dark">
            →
          </span>
        </article>
      ))}
    </div>
  );
}

/** Magasin: a lead story with a large photo, and two stories in a ruled column. */
function MagasinFeatured({ main, others }: Props) {
  return (
    <div className="mt-8 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
      <article className="group relative">
        <div className="relative aspect-[3/2] overflow-hidden bg-brand-soft">
          <CoverImage doc={main} sizes="(min-width: 1024px) 60vw, 100vw" />
        </div>
        <p className="style-label mt-5 text-brand-dark">Utvald guide</p>
        <h3 className="mt-1 font-display text-3xl leading-tight text-ink md:text-4xl">
          <Link href={main.href} className="after:absolute after:inset-0 decoration-brand decoration-2 underline-offset-4 group-hover:underline">
            {main.frontmatter.title}
          </Link>
        </h3>
        <p className="mt-3 text-lg italic text-muted">{main.frontmatter.lead}</p>
      </article>
      <div className="divide-y divide-line border-t-2 border-ink lg:border-l lg:border-t-0 lg:border-l-line lg:pl-10">
        {others.map((doc) => (
          <article key={doc.href} className="group relative py-6 first:pt-4 lg:first:pt-0">
            <p className="style-label text-brand-dark">Utvald guide</p>
            <h3 className="mt-1 font-display text-2xl leading-tight text-ink">
              <Link href={doc.href} className="after:absolute after:inset-0 decoration-brand decoration-2 underline-offset-4 group-hover:underline">
                {doc.frontmatter.title}
              </Link>
            </h3>
            <p className="mt-2 line-clamp-3 italic text-muted">{doc.frontmatter.lead}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
