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

  if (style === "lekfull") {
    return (
      <article className="group relative flex flex-col rounded-[1.75rem] bg-surface p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:-rotate-1 hover:shadow-md">
        <Picture src={doc.frontmatter.image} alt="" className="rounded-[1.25rem]" sizes={sizes} />
        <div className="flex flex-1 flex-col p-3 pt-4">
          {category && (
            <p>
              <CategoryTag title={category.title} />
            </p>
          )}
          <Heading className="mt-3 font-display text-2xl text-ink">
            <Link href={doc.href} className="after:absolute after:inset-0">
              {doc.frontmatter.title}
            </Link>
          </Heading>
          <p className="mt-2 line-clamp-2 text-sm text-muted">{doc.frontmatter.lead}</p>
        </div>
      </article>
    );
  }

  if (style === "exklusiv") {
    return (
      <article className="group relative flex flex-col">
        <div className="overflow-hidden">
          <Picture
            src={doc.frontmatter.image}
            alt=""
            aspect="aspect-[4/5]"
            className="rounded-none brightness-90 transition duration-700 group-hover:scale-[1.03] group-hover:brightness-100"
            sizes={sizes}
          />
        </div>
        <p className="style-label mt-6">{category?.title ?? "Guide"}</p>
        <Heading className="mt-3 font-display text-2xl leading-snug text-ink transition group-hover:text-[var(--accent)]">
          <Link href={doc.href} className="after:absolute after:inset-0">
            {doc.frontmatter.title}
          </Link>
        </Heading>
        <p className="mt-3 text-xs uppercase tracking-[0.2em] text-muted">
          <time dateTime={modified}>{formatDate(modified)}</time>
        </p>
      </article>
    );
  }

  if (style === "bento") {
    return (
      <article className="group relative flex flex-col rounded-[1.75rem] bg-surface p-2 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
        <Picture src={doc.frontmatter.image} alt="" className="rounded-[1.35rem]" sizes={sizes} />
        <div className="flex flex-1 flex-col p-4">
          {category && (
            <p>
              <CategoryTag title={category.title} />
            </p>
          )}
          <Heading className="mt-3 text-lg font-bold leading-snug tracking-tight text-ink">
            <Link href={doc.href} className="after:absolute after:inset-0">
              {doc.frontmatter.title}
            </Link>
          </Heading>
          <p className="mt-2 line-clamp-2 text-sm text-muted">{doc.frontmatter.lead}</p>
          <p className="mt-auto flex items-center justify-between pt-4 text-xs font-semibold text-muted">
            <time dateTime={modified}>{formatDate(modified)}</time>
            <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-page text-ink transition group-hover:bg-ink group-hover:text-white">
              →
            </span>
          </p>
        </div>
      </article>
    );
  }

  if (style === "retro") {
    return (
      <article className="group relative flex flex-col">
        <Picture src={doc.frontmatter.image} alt="" aspect="aspect-[4/5]" className="rounded-t-full border-2 border-ink" sizes={sizes} />
        {category && (
          <p className="mt-4">
            <CategoryTag title={category.title} />
          </p>
        )}
        <Heading className="mt-3 font-display text-2xl leading-tight text-ink transition group-hover:text-brand">
          <Link href={doc.href} className="after:absolute after:inset-0">
            {doc.frontmatter.title}
          </Link>
        </Heading>
        <p className="mt-2 line-clamp-2 text-muted">{doc.frontmatter.lead}</p>
      </article>
    );
  }

  if (style === "glas") {
    return (
      <article className="glass group relative flex flex-col rounded-[1.75rem] p-3 transition hover:-translate-y-0.5">
        <Picture src={doc.frontmatter.image} alt="" className="rounded-[1.25rem]" sizes={sizes} />
        <div className="flex flex-1 flex-col p-3 pt-4">
          {category && (
            <p>
              <CategoryTag title={category.title} />
            </p>
          )}
          <Heading className="mt-3 text-lg font-bold leading-snug tracking-tight text-ink">
            <Link href={doc.href} className="after:absolute after:inset-0">
              {doc.frontmatter.title}
            </Link>
          </Heading>
          <p className="mt-2 line-clamp-2 text-sm text-muted">{doc.frontmatter.lead}</p>
        </div>
      </article>
    );
  }

  if (style === "studio") {
    return (
      <article className="group relative flex flex-col">
        <div className="overflow-hidden bg-surface">
          <Picture
            src={doc.frontmatter.image}
            alt=""
            aspect="aspect-[4/3]"
            className="rounded-none transition duration-700 group-hover:scale-[1.02]"
            sizes={sizes}
          />
        </div>
        <p className="mt-3 text-xs text-muted">
          <time dateTime={modified}>{formatDate(modified)}</time>
          {category && <> i {category.title}</>}
        </p>
        <Heading className="mt-3 font-display text-2xl leading-[1.08] text-ink/75 transition group-hover:text-ink">
          <Link href={doc.href} className="after:absolute after:inset-0">
            {doc.frontmatter.title}
          </Link>
        </Heading>
      </article>
    );
  }

  if (style === "skog") {
    return (
      <article className="group relative flex flex-col overflow-hidden rounded-xl bg-surface shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
        <Picture
          src={doc.frontmatter.image}
          alt=""
          className="rounded-none transition duration-500 group-hover:scale-[1.02]"
          sizes={sizes}
        />
        <div className="flex flex-1 flex-col p-5">
          {category && (
            <p>
              <CategoryTag title={category.title} />
            </p>
          )}
          <Heading className="mt-3 font-display text-lg font-semibold leading-snug text-ink">
            <Link href={doc.href} className="after:absolute after:inset-0 group-hover:text-brand-dark">
              {doc.frontmatter.title}
            </Link>
          </Heading>
          <p className="mt-2 line-clamp-2 text-sm text-muted">{doc.frontmatter.lead}</p>
        </div>
      </article>
    );
  }

  if (style === "nordisk") {
    return (
      <article className="group relative flex flex-col">
        <div className="overflow-hidden rounded-md">
          <Picture
            src={doc.frontmatter.image}
            alt=""
            aspect="aspect-[4/5]"
            className="rounded-none transition duration-500 group-hover:scale-[1.03]"
            sizes={sizes}
          />
        </div>
        {category && (
          <p className="mt-5">
            <CategoryTag title={category.title} />
          </p>
        )}
        <Heading className="mt-1 font-display text-xl leading-snug text-ink">
          <Link href={doc.href} className="after:absolute after:inset-0">
            {doc.frontmatter.title}
          </Link>
        </Heading>
        <p className="mt-2 line-clamp-2 text-muted">{doc.frontmatter.lead}</p>
      </article>
    );
  }

  if (style === "utomhus") {
    return (
      <article className="group relative flex flex-col border-2 border-ink bg-surface shadow-[4px_4px_0_0_var(--ink)] transition hover:-translate-y-1 hover:shadow-[6px_6px_0_0_var(--ink)]">
        <div className="flex items-center justify-between gap-3 bg-ink px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-page">
          <span className="truncate">{category?.navLabel ?? "Guide"}</span>
          <time dateTime={modified} className="text-[var(--accent)]">
            {modified}
          </time>
        </div>
        <Picture
          src={doc.frontmatter.image}
          alt=""
          className="rounded-none border-b-2 border-ink saturate-[0.85] transition group-hover:saturate-100"
          sizes={sizes}
        />
        <div className="flex flex-1 flex-col p-5">
          <Heading className="font-display text-2xl font-extrabold uppercase leading-[1.02] text-ink">
            <Link href={doc.href} className="after:absolute after:inset-0">
              {doc.frontmatter.title}
            </Link>
          </Heading>
          <p className="mt-3 line-clamp-3 text-sm text-muted">{doc.frontmatter.lead}</p>
          <p aria-hidden="true" className="mt-auto pt-4 font-mono text-sm font-bold uppercase tracking-[0.14em] text-brand-dark">
            Läs guiden <span className="inline-block transition group-hover:translate-x-1">▶</span>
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
