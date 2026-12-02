import Link from "next/link";
import { getCategory } from "@/config/sites";
import { type Doc, lastModified } from "@/lib/content";
import { formatDate } from "@/lib/site";
import { style } from "@/lib/style";
import { CategoryTag } from "./CategoryTag";
import { Picture } from "./Picture";

/** An article card in the site's design style. */
export function ArticleCard({ doc, headingLevel = "h3" }: { doc: Doc; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  const category = doc.category ? getCategory(doc.category) : undefined;
  const modified = lastModified(doc);
  const sizes = "(min-width: 768px) 33vw, 100vw";

  if (style === "modern") {
    return (
      <article className="group relative flex flex-col border border-ink bg-surface transition hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_var(--brand)]">
        <div className="flex items-center justify-between gap-3 border-b border-ink px-4 py-2 font-mono text-[0.7rem] uppercase tracking-wider text-muted">
          <span className="truncate">{category?.navLabel ?? "Guide"}</span>
          <time dateTime={modified}>{modified}</time>
        </div>
        <Picture src={doc.frontmatter.image} alt="" className="rounded-none border-b border-ink" sizes={sizes} />
        <div className="flex flex-1 flex-col p-5">
          <Heading className="font-display text-lg font-bold leading-snug text-ink">
            <Link href={doc.href} className="after:absolute after:inset-0 group-hover:text-brand-dark">
              {doc.frontmatter.title}
            </Link>
          </Heading>
          <p className="mt-2 line-clamp-3 text-sm text-muted">{doc.frontmatter.lead}</p>
          <p aria-hidden="true" className="mt-auto pt-4 font-mono text-xs uppercase tracking-wider text-brand-dark">
            Läs <span className="inline-block transition group-hover:translate-x-1">→</span>
          </p>
        </div>
      </article>
    );
  }

  if (style === "magasin") {
    return (
      <article className="group relative flex flex-col border-t-2 border-ink pt-4">
        <Picture src={doc.frontmatter.image} alt="" aspect="aspect-[3/2]" className="rounded-none" sizes={sizes} />
        {category && (
          <p className="mt-4">
            <CategoryTag title={category.title} />
          </p>
        )}
        <Heading className="mt-1 font-display text-2xl leading-tight text-ink">
          <Link href={doc.href} className="after:absolute after:inset-0 decoration-brand decoration-2 underline-offset-4 group-hover:underline">
            {doc.frontmatter.title}
          </Link>
        </Heading>
        <p className="mt-2 line-clamp-3 italic text-muted">{doc.frontmatter.lead}</p>
        <p className="mt-auto pt-3 text-sm text-muted">
          <time dateTime={modified}>{formatDate(modified)}</time>
        </p>
      </article>
    );
  }

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Picture src={doc.frontmatter.image} alt="" className="rounded-none" sizes={sizes} />
      <div className="flex flex-1 flex-col p-5">
        {category && (
          <p>
            <CategoryTag title={category.title} />
          </p>
        )}
        <Heading className="mt-3 font-display text-lg font-semibold text-ink">
          <Link href={doc.href} className="after:absolute after:inset-0 group-hover:text-brand-dark">
            {doc.frontmatter.title}
          </Link>
        </Heading>
        <p className="mt-2 line-clamp-3 text-sm text-muted">{doc.frontmatter.lead}</p>
        <p className="mt-auto pt-4 text-xs text-muted">
          <time dateTime={modified}>{formatDate(modified)}</time>
        </p>
      </div>
    </article>
  );
}
