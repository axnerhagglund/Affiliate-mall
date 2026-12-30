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
  if (style === "nordisk") return <NordiskFeatured main={main} others={others} />;
  if (style === "utomhus") return <UtomhusFeatured main={main} others={others} />;
  if (style === "skog") return <SkogFeatured docs={[main, ...others]} />;
  if (style === "studio") return <StudioFeatured docs={[main, ...others]} />;
  if (style === "lekfull") return <LekfullFeatured main={main} others={others} />;
  if (style === "exklusiv") return <ExklusivFeatured main={main} others={others} />;
  if (style === "bento") return <BentoFeatured main={main} others={others} />;
  if (style === "retro") return <RetroFeatured docs={[main, ...others]} />;
  if (style === "glas") return <GlasFeatured main={main} others={others} />;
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

/** Nordisk: one wide image with the title beside it, then the others as quiet text rows. */
function NordiskFeatured({ main, others }: Props) {
  return (
    <div className="mt-10">
      <article className="group relative grid gap-8 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-end">
        <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-brand-soft">
          <div className="absolute inset-0 transition duration-500 group-hover:scale-[1.03]">
            <CoverImage doc={main} sizes="(min-width: 768px) 60vw, 100vw" />
          </div>
        </div>
        <div className="md:pb-4">
          <p className="style-label text-muted">Utvald guide</p>
          <h3 className="mt-3 font-display text-3xl font-light leading-tight text-ink md:text-4xl">
            <Link href={main.href} className="after:absolute after:inset-0">
              {main.frontmatter.title}
            </Link>
          </h3>
          <p className="mt-4 text-muted">{main.frontmatter.lead}</p>
          <p aria-hidden="true" className="mt-6 font-medium text-ink">
            Läs guiden <span className="inline-block transition group-hover:translate-x-1">→</span>
          </p>
        </div>
      </article>
      {others.length > 0 && (
        <div className="mt-12 grid border-t border-line md:grid-cols-2">
          {others.map((doc) => (
            <article key={doc.href} className="group relative border-b border-line py-7 md:odd:pr-10 md:even:border-l md:even:pl-10">
              <h3 className="font-display text-xl text-ink">
                <Link href={doc.href} className="after:absolute after:inset-0">
                  {doc.frontmatter.title}
                </Link>
              </h3>
              <p className="mt-2 line-clamp-2 text-muted">{doc.frontmatter.lead}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

/** Utomhus: a dark photo plate with a stamped title, and two bordered trail cards. */
function UtomhusFeatured({ main, others }: Props) {
  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <article className="group relative isolate flex min-h-96 flex-col justify-end overflow-hidden border-2 border-ink bg-ink p-7 text-page shadow-[6px_6px_0_0_var(--ink)]">
        <div className="absolute inset-0 -z-10">
          <CoverImage doc={main} sizes="(min-width: 1024px) 60vw, 100vw" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
        <p className="self-start bg-[var(--accent)] px-2 py-0.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-ink">Utvald guide</p>
        <h3 className="mt-3 font-display text-3xl font-extrabold uppercase leading-[0.95] md:text-5xl">
          <Link href={main.href} className="after:absolute after:inset-0">
            {main.frontmatter.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-2 text-page/80">{main.frontmatter.lead}</p>
      </article>
      <div className="grid content-start gap-6">
        {others.map((doc, index) => (
          <article
            key={doc.href}
            className="group relative flex flex-col border-2 border-ink bg-surface p-6 shadow-[4px_4px_0_0_var(--ink)] transition hover:-translate-y-0.5"
          >
            <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-brand-dark">Etapp {String(index + 2).padStart(2, "0")}</p>
            <h3 className="mt-2 font-display text-2xl font-extrabold uppercase leading-none text-ink">
              <Link href={doc.href} className="after:absolute after:inset-0">
                {doc.frontmatter.title}
              </Link>
            </h3>
            <p className="mt-3 line-clamp-2 text-sm text-muted">{doc.frontmatter.lead}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

/** Skog: equal photo cards on the dark band, the title on a light strip below. */
function SkogFeatured({ docs }: { docs: Doc[] }) {
  return (
    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {docs.map((doc) => (
        <article key={doc.href} className="group relative flex flex-col overflow-hidden rounded-xl bg-page text-ink">
          <div className="relative aspect-[16/9] overflow-hidden bg-brand">
            <div className="absolute inset-0 transition duration-500 group-hover:scale-[1.03]">
              <CoverImage doc={doc} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
            </div>
          </div>
          <div className="flex flex-1 flex-col px-5 py-4">
            <h3 className="font-semibold leading-snug">
              <Link href={doc.href} className="after:absolute after:inset-0">
                {doc.frontmatter.title}
              </Link>
            </h3>
            <p className="mt-1 line-clamp-2 text-sm text-muted">{doc.frontmatter.lead}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

/** Studio: large images without frames, the title left and the label right underneath. */
function StudioFeatured({ docs }: { docs: Doc[] }) {
  return (
    <div className="mt-10 grid gap-x-7 gap-y-12 md:grid-cols-2">
      {docs.map((doc) => (
        <article key={doc.href} className="group relative">
          <div className="relative aspect-[4/3] overflow-hidden bg-surface">
            <div className="absolute inset-0 transition duration-700 group-hover:scale-[1.02]">
              <CoverImage doc={doc} sizes="(min-width: 768px) 50vw, 100vw" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline justify-between gap-4 text-[0.95rem]">
            <h3 className="text-ink">
              <Link href={doc.href} className="after:absolute after:inset-0">
                {doc.frontmatter.title}
              </Link>
            </h3>
            <span className="shrink-0 text-muted">Utvald guide</span>
          </div>
        </article>
      ))}
    </div>
  );
}

/** Lekfull: a big accent card with a blob-shaped photo, and the others as colour cards. */
function LekfullFeatured({ main, others }: Props) {
  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
      <article className="group relative grid items-center gap-6 overflow-hidden rounded-[2rem] bg-[color-mix(in_srgb,var(--accent)_55%,white)] p-7 transition duration-300 hover:-rotate-1 sm:grid-cols-[1fr_1fr]">
        <div className="relative aspect-square overflow-hidden rounded-[58%_42%_45%_55%/52%_58%_42%_48%] bg-white">
          <CoverImage doc={main} sizes="(min-width: 1024px) 30vw, 80vw" />
        </div>
        <div>
          <p className="inline-block -rotate-3 rounded-full bg-ink px-3 py-1 text-xs font-extrabold text-white">Utvald guide</p>
          <h3 className="mt-4 font-display text-3xl text-ink md:text-4xl">
            <Link href={main.href} className="after:absolute after:inset-0">
              {main.frontmatter.title}
            </Link>
          </h3>
          <p className="mt-3 line-clamp-3 text-ink/80">{main.frontmatter.lead}</p>
        </div>
      </article>
      <div className="grid content-start gap-6">
        {others.map((doc) => (
          <article key={doc.href} className="group relative rounded-[2rem] bg-brand-soft p-7 transition duration-300 hover:-translate-y-1 hover:rotate-1">
            <h3 className="font-display text-2xl text-ink">
              <Link href={doc.href} className="after:absolute after:inset-0">
                {doc.frontmatter.title}
              </Link>
            </h3>
            <p className="mt-2 line-clamp-2 text-sm text-muted">{doc.frontmatter.lead}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

/** Exklusiv: one wide photograph with the title set over it in italic serif, the others in a ruled row. */
function ExklusivFeatured({ main, others }: Props) {
  return (
    <div className="mt-10">
      <article className="group relative isolate flex min-h-[26rem] items-end overflow-hidden p-8 md:p-12">
        <div className="absolute inset-0 -z-10 brightness-75 transition duration-700 group-hover:scale-[1.02]">
          <CoverImage doc={main} sizes="(min-width: 1152px) 1120px, 100vw" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-page via-page/50 to-transparent" />
        <div className="max-w-xl">
          <p className="style-label">Utvald guide</p>
          <h3 className="mt-4 font-display text-4xl italic leading-tight text-ink md:text-5xl">
            <Link href={main.href} className="after:absolute after:inset-0">
              {main.frontmatter.title}
            </Link>
          </h3>
        </div>
      </article>
      {others.length > 0 && (
        <div className="grid border-b border-line md:grid-cols-2">
          {others.map((doc) => (
            <article key={doc.href} className="group relative border-t border-line py-8 md:odd:pr-10 md:even:border-l md:even:pl-10">
              <h3 className="font-display text-2xl text-ink transition group-hover:text-[var(--accent)]">
                <Link href={doc.href} className="after:absolute after:inset-0">
                  {doc.frontmatter.title}
                </Link>
              </h3>
              <p className="mt-2 line-clamp-2 font-light text-muted">{doc.frontmatter.lead}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

/** Bento: the lead guide as a big photo tile with a white title chip, the others as small tiles. */
function BentoFeatured({ main, others }: Props) {
  return (
    <div className="mt-8 grid auto-rows-[minmax(11rem,auto)] gap-4 md:grid-cols-3">
      <article className="group relative isolate flex flex-col justify-end overflow-hidden rounded-[1.75rem] bg-brand-soft p-3 md:col-span-2 md:row-span-2">
        <div className="absolute inset-0 -z-10 transition duration-500 group-hover:scale-[1.02]">
          <CoverImage doc={main} sizes="(min-width: 768px) 66vw, 100vw" />
        </div>
        <div className="rounded-[1.35rem] bg-surface/95 p-5 backdrop-blur md:max-w-md">
          <p className="style-label text-brand">Utvald guide</p>
          <h3 className="mt-2 text-xl font-extrabold tracking-tight text-ink md:text-2xl">
            <Link href={main.href} className="after:absolute after:inset-0">
              {main.frontmatter.title}
            </Link>
          </h3>
        </div>
      </article>
      {others.map((doc) => (
        <article key={doc.href} className="group relative flex flex-col justify-between rounded-[1.75rem] bg-surface p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
          <h3 className="text-lg font-bold leading-snug tracking-tight text-ink">
            <Link href={doc.href} className="after:absolute after:inset-0">
              {doc.frontmatter.title}
            </Link>
          </h3>
          <span aria-hidden="true" className="mt-4 grid size-10 place-items-center self-end rounded-full bg-page text-ink transition group-hover:bg-ink group-hover:text-white">
            →
          </span>
        </article>
      ))}
    </div>
  );
}

/** Retro: the guides as arches side by side. */
function RetroFeatured({ docs }: { docs: Doc[] }) {
  return (
    <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {docs.map((doc) => (
        <article key={doc.href} className="group relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full border-2 border-ink bg-brand-soft">
            <CoverImage doc={doc} sizes="(min-width: 1024px) 33vw, 50vw" />
          </div>
          <h3 className="mt-4 font-display text-2xl leading-tight text-ink transition group-hover:text-brand">
            <Link href={doc.href} className="after:absolute after:inset-0">
              {doc.frontmatter.title}
            </Link>
          </h3>
          <p className="mt-2 line-clamp-2 text-muted">{doc.frontmatter.lead}</p>
        </article>
      ))}
    </div>
  );
}

/** Glas: the lead guide in a wide frosted card, the others in smaller frosted cards. */
function GlasFeatured({ main, others }: Props) {
  return (
    <div className="mt-8 grid gap-5">
      <article className="glass group relative grid items-center gap-6 rounded-[2rem] p-3 md:grid-cols-[1.2fr_1fr]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-brand-soft">
          <CoverImage doc={main} sizes="(min-width: 768px) 55vw, 100vw" />
        </div>
        <div className="p-4 md:p-6">
          <p className="style-label text-brand">Utvald guide</p>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-ink md:text-3xl">
            <Link href={main.href} className="after:absolute after:inset-0">
              {main.frontmatter.title}
            </Link>
          </h3>
          <p className="mt-3 line-clamp-3 text-muted">{main.frontmatter.lead}</p>
        </div>
      </article>
      {others.length > 0 && (
        <div className="grid gap-5 md:grid-cols-2">
          {others.map((doc) => (
            <article key={doc.href} className="glass group relative rounded-[1.75rem] p-6 transition hover:-translate-y-0.5">
              <h3 className="text-lg font-bold tracking-tight text-ink">
                <Link href={doc.href} className="after:absolute after:inset-0">
                  {doc.frontmatter.title}
                </Link>
              </h3>
              <p className="mt-2 line-clamp-2 text-sm text-muted">{doc.frontmatter.lead}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
