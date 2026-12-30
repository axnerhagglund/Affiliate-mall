import type { ReactNode } from "react";
import { formatDate } from "@/lib/site";
import { affiliateUrl, formatPrice, getProduct, isAffiliate, linkProps, retailerName, sortedOffers, type Offer, type Product } from "@/lib/products";
import { style } from "@/lib/style";
import { ProductImage } from "./ProductImage";

const AD_NOTE = "Annonslänk – vi får provision om du handlar, utan extra kostnad för dig.";

/**
 * <ProductCard id="..." /> in MDX, in the site's design style. Everything comes from
 * products.json; affiliate links get the article slug as sub-id and the ad label.
 * Cheapest offer first.
 */
export function ProductCard({ id, articleSlug }: { id: string; articleSlug: string }) {
  const product = getProduct(id);
  const [best, ...others] = sortedOffers(product);
  const props = { product, best, others, articleSlug, ad: product.offers.some(isAffiliate) };
  if (style === "modern") return <ModernCard {...props} />;
  if (style === "magasin") return <MagasinCard {...props} />;
  if (style === "nordisk") return <NordiskCard {...props} />;
  if (style === "utomhus") return <UtomhusCard {...props} />;
  if (style === "skog") return <SkogCard {...props} />;
  if (style === "studio") return <StudioCard {...props} />;
  if (style === "lekfull") return <LekfullCard {...props} />;
  if (style === "exklusiv") return <ExklusivCard {...props} />;
  if (style === "bento") return <BentoCard {...props} />;
  if (style === "retro") return <RetroCard {...props} />;
  if (style === "glas") return <GlasCard {...props} />;
  return <NaturligCard {...props} />;
}

type Props = { product: Product; best: Offer; others: Offer[]; articleSlug: string; ad: boolean };

function OldPrice({ offer }: { offer: Offer }) {
  if (!offer.oldPrice || offer.oldPrice <= offer.price) return null;
  return <s className="ml-2 text-sm font-normal text-muted">{formatPrice(offer.oldPrice)}</s>;
}

function OtherOffers({ others, articleSlug, className }: { others: Offer[]; articleSlug: string; className: string }) {
  if (others.length === 0) return null;
  return (
    <ul className={`mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm ${className}`}>
      {others.map((offer) => (
        <li key={offer.retailer}>
          <a href={affiliateUrl(offer, articleSlug)} {...linkProps(offer)} className="text-brand-dark underline underline-offset-2">
            {formatPrice(offer.price)} hos {retailerName(offer)}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Naturlig: a soft tinted card with the price and a button. */
function NaturligCard({ product, best, others, articleSlug, ad }: Props) {
  return (
    <aside id={`produkt-${product.id}`} className="not-prose relative my-8 scroll-mt-24 rounded-2xl border border-line bg-brand-soft/50 p-5 shadow-sm md:p-6">
      {product.badge && (
        <p className="absolute -top-3 left-5 rounded-full bg-brand-dark px-3 py-1 text-xs font-semibold text-white">{product.badge}</p>
      )}
      <div className="grid gap-5 sm:grid-cols-[10rem_1fr]">
        <ProductImage product={product} sizes="160px" />
        <div className="flex flex-col">
          <p className="font-display text-lg font-semibold text-ink">{product.name}</p>
          <p className="mt-1 text-sm text-ink/85">{product.shortDescription}</p>
          {ad && <p className="mt-2 text-xs text-muted">{AD_NOTE}</p>}
          <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-4">
            <div>
              <p className="text-2xl font-bold text-ink">
                {formatPrice(best.price)}
                <OldPrice offer={best} />
              </p>
              <p className="text-xs text-muted">
                Pris hos {retailerName(best)} {formatDate(best.priceCheckedAt)} – kan ha ändrats
              </p>
            </div>
            <a
              href={affiliateUrl(best, articleSlug)}
              {...linkProps(best)}
              className="rounded-lg bg-brand px-5 py-3 font-semibold text-white hover:bg-brand-dark"
            >
              Köp på {retailerName(best)}
            </a>
          </div>
          <OtherOffers others={others} articleSlug={articleSlug} className="" />
        </div>
      </div>
    </aside>
  );
}

/** Modern: a data sheet with a header strip, spec rows and a full-width button. */
function ModernCard({ product, best, others, articleSlug, ad }: Props) {
  return (
    <aside id={`produkt-${product.id}`} className="not-prose my-8 scroll-mt-24 border border-ink bg-surface">
      <div className="flex items-center justify-between gap-3 border-b border-ink px-4 py-2 font-mono text-[0.7rem] uppercase tracking-wider">
        <span className={product.badge ? "bg-ink px-2 py-0.5 text-white" : "text-muted"}>{product.badge ?? "Produkt"}</span>
        {product.bestFor && <span className="truncate text-muted">{product.bestFor}</span>}
      </div>
      <div className="grid sm:grid-cols-[11rem_1fr]">
        <div className="border-b border-ink p-4 sm:border-b-0 sm:border-r">
          <ProductImage product={product} sizes="176px" />
        </div>
        <div className="flex flex-col p-5">
          <p className="font-display text-xl font-bold leading-snug text-ink">{product.name}</p>
          <p className="mt-1 text-sm text-muted">{product.shortDescription}</p>
          <dl className="mt-4 text-sm">
            <div className="flex items-baseline justify-between gap-4 border-t border-dashed border-line py-2">
              <dt className="font-mono text-xs uppercase tracking-wider text-muted">Pris</dt>
              <dd className="font-mono text-2xl font-semibold text-ink">
                {formatPrice(best.price)}
                <OldPrice offer={best} />
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-t border-dashed border-line py-2">
              <dt className="font-mono text-xs uppercase tracking-wider text-muted">Butik</dt>
              <dd className="text-ink">{retailerName(best)}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-y border-dashed border-line py-2">
              <dt className="font-mono text-xs uppercase tracking-wider text-muted">Pris kontrollerat</dt>
              <dd className="text-ink">{formatDate(best.priceCheckedAt)}</dd>
            </div>
          </dl>
          {ad && <p className="mt-2 text-xs text-muted">{AD_NOTE}</p>}
          <OtherOffers others={others} articleSlug={articleSlug} className="font-mono text-xs" />
        </div>
      </div>
      <a
        href={affiliateUrl(best, articleSlug)}
        {...linkProps(best)}
        className="group flex items-center justify-between border-t border-ink bg-ink px-5 py-3.5 font-semibold text-white hover:bg-brand"
      >
        Köp på {retailerName(best)}
        <span aria-hidden="true" className="font-mono transition group-hover:translate-x-1">
          →
        </span>
      </a>
    </aside>
  );
}

/** Magasin: an editor's box between heavy rules, serif name and an ink button. */
function MagasinCard({ product, best, others, articleSlug, ad }: Props) {
  return (
    <aside id={`produkt-${product.id}`} className="not-prose my-10 scroll-mt-24 border-y-4 border-ink py-6">
      {product.badge && <p className="style-label text-brand-dark">{product.badge}</p>}
      <div className="mt-3 grid gap-6 sm:grid-cols-[10rem_1fr]">
        <ProductImage product={product} sizes="160px" />
        <div className="flex flex-col">
          <div className="pb-4">
            <p className="font-display text-2xl leading-tight text-ink">{product.name}</p>
            <p className="mt-2 italic text-muted">{product.shortDescription}</p>
            {ad && <p className="mt-2 text-xs text-muted">{AD_NOTE}</p>}
          </div>
          <div className="mt-auto flex flex-wrap items-end justify-between gap-4 border-t border-line pt-4">
            <div>
              <p className="font-display text-3xl text-ink">
                {formatPrice(best.price)}
                <OldPrice offer={best} />
              </p>
              <p className="text-sm italic text-muted">
                Hos {retailerName(best)}, {formatDate(best.priceCheckedAt)} – kan ha ändrats
              </p>
            </div>
            <a
              href={affiliateUrl(best, articleSlug)}
              {...linkProps(best)}
              className="bg-ink px-6 py-3 font-semibold tracking-wide text-page hover:bg-brand-dark"
            >
              Köp på {retailerName(best)}
            </a>
          </div>
          <OtherOffers others={others} articleSlug={articleSlug} className="" />
        </div>
      </div>
    </aside>
  );
}

/** Nordisk: a quiet white surface, the image large, a light price and a round button. */
function NordiskCard({ product, best, others, articleSlug, ad }: Props) {
  return (
    <aside id={`produkt-${product.id}`} className="not-prose my-10 scroll-mt-28 rounded-md bg-surface p-6 md:p-8">
      <div className="grid gap-8 sm:grid-cols-[12rem_1fr]">
        <ProductImage product={product} sizes="192px" />
        <div className="flex flex-col">
          {product.badge && <p className="text-sm text-brand-dark">{product.badge}</p>}
          <p className="mt-1 font-display text-2xl font-light leading-snug text-ink">{product.name}</p>
          <p className="mt-2 text-muted">{product.shortDescription}</p>
          {ad && <p className="mt-3 text-xs text-muted">{AD_NOTE}</p>}
          <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
            <div>
              <p className="font-display text-3xl font-light text-ink">
                {formatPrice(best.price)}
                <OldPrice offer={best} />
              </p>
              <p className="text-sm text-muted">
                {retailerName(best)}, {formatDate(best.priceCheckedAt)} – kan ha ändrats
              </p>
            </div>
            <a
              href={affiliateUrl(best, articleSlug)}
              {...linkProps(best)}
              className="rounded-full bg-ink px-6 py-3 font-medium text-white transition hover:bg-brand-dark"
            >
              Köp på {retailerName(best)}
            </a>
          </div>
          <OtherOffers others={others} articleSlug={articleSlug} className="" />
        </div>
      </div>
    </aside>
  );
}

/** Utomhus: a gear tag with a punched hole, spec rows and a full-width accent button. */
function UtomhusCard({ product, best, others, articleSlug, ad }: Props) {
  return (
    <aside
      id={`produkt-${product.id}`}
      className="not-prose my-10 scroll-mt-24 border-2 border-ink bg-surface shadow-[6px_6px_0_0_var(--ink)]"
    >
      <div className="flex items-center gap-3 bg-ink px-4 py-2 font-mono text-sm font-bold uppercase tracking-[0.14em] text-page">
        <span aria-hidden="true" className="size-3 shrink-0 rounded-full border-2 border-page/60" />
        <span className={product.badge ? "text-[var(--accent)]" : "text-page/70"}>{product.badge ?? "Utrustning"}</span>
        {product.bestFor && <span className="ml-auto truncate text-page/60 normal-case tracking-normal">{product.bestFor}</span>}
      </div>
      <div className="grid sm:grid-cols-[11rem_1fr]">
        <div className="border-b-2 border-ink p-4 sm:border-b-0 sm:border-r-2">
          <div className="mx-auto w-40 sm:w-auto">
            <ProductImage product={product} sizes="176px" />
          </div>
        </div>
        <div className="flex flex-col p-5">
          <p className="font-display text-3xl font-extrabold uppercase leading-none text-ink">{product.name}</p>
          <p className="mt-2 text-sm text-muted">{product.shortDescription}</p>
          <dl className="mt-4 grid grid-cols-3 border-2 border-ink text-center">
            <div className="border-r-2 border-ink p-2">
              <dt className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.14em] text-muted">Pris</dt>
              <dd className="font-display text-2xl font-extrabold text-ink">{formatPrice(best.price)}</dd>
            </div>
            <div className="border-r-2 border-ink p-2">
              <dt className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.14em] text-muted">Butik</dt>
              <dd className="pt-1 font-semibold text-ink">{retailerName(best)}</dd>
            </div>
            <div className="p-2">
              <dt className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.14em] text-muted">Kontrollerat</dt>
              <dd className="pt-1 text-sm font-semibold text-ink">{formatDate(best.priceCheckedAt)}</dd>
            </div>
          </dl>
          {best.oldPrice && best.oldPrice > best.price && (
            <p className="mt-2 text-sm text-muted">
              Tidigare <s>{formatPrice(best.oldPrice)}</s>
            </p>
          )}
          {ad && <p className="mt-2 text-xs text-muted">{AD_NOTE}</p>}
          <OtherOffers others={others} articleSlug={articleSlug} className="font-mono text-sm font-semibold" />
        </div>
      </div>
      <a
        href={affiliateUrl(best, articleSlug)}
        {...linkProps(best)}
        className="group flex items-center justify-between border-t-2 border-ink bg-[var(--accent)] px-5 py-3.5 font-bold uppercase tracking-wide text-ink hover:bg-ink hover:text-page"
      >
        Köp på {retailerName(best)}
        <span aria-hidden="true" className="transition group-hover:translate-x-1">
          ▶
        </span>
      </a>
    </aside>
  );
}

/** Skog: a rounded card with a dark badge, a bold price and a button in the dark brand colour. */
function SkogCard({ product, best, others, articleSlug, ad }: Props) {
  return (
    <aside id={`produkt-${product.id}`} className="not-prose relative my-8 scroll-mt-24 rounded-2xl border border-line bg-surface p-5 md:p-6">
      {product.badge && (
        <p className="absolute -top-3 left-5 rounded-full bg-brand-dark px-3 py-1 text-xs font-semibold text-page">{product.badge}</p>
      )}
      <div className="grid gap-5 sm:grid-cols-[10rem_1fr]">
        <div className="overflow-hidden rounded-lg">
          <ProductImage product={product} sizes="160px" />
        </div>
        <div className="flex flex-col">
          <p className="text-lg font-semibold text-ink">{product.name}</p>
          <p className="mt-1 text-sm text-muted">{product.shortDescription}</p>
          {ad && <p className="mt-2 text-xs text-muted">{AD_NOTE}</p>}
          <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-4">
            <div>
              <p className="text-2xl font-bold text-brand-dark">
                {formatPrice(best.price)}
                <OldPrice offer={best} />
              </p>
              <p className="text-xs text-muted">
                Pris hos {retailerName(best)} {formatDate(best.priceCheckedAt)} – kan ha ändrats
              </p>
            </div>
            <a
              href={affiliateUrl(best, articleSlug)}
              {...linkProps(best)}
              className="group inline-flex items-center gap-2 rounded-md bg-brand-dark px-5 py-3 font-semibold text-page transition hover:bg-brand"
            >
              Köp på {retailerName(best)}
              <span aria-hidden="true" className="transition group-hover:translate-x-0.5">
                ›
              </span>
            </a>
          </div>
          <OtherOffers others={others} articleSlug={articleSlug} className="" />
        </div>
      </div>
    </aside>
  );
}

/** Studio: a black rule, the image on a grey field, large medium-weight name and price, and a pill button. */
function StudioCard({ product, best, others, articleSlug, ad }: Props) {
  return (
    <aside id={`produkt-${product.id}`} className="not-prose my-12 scroll-mt-24 border-t border-ink pt-6">
      <div className="grid gap-6 sm:grid-cols-[11rem_1fr]">
        <div className="bg-surface p-4">
          <ProductImage product={product} sizes="176px" />
        </div>
        <div className="flex flex-col">
          <div className="flex flex-wrap items-center gap-2">
            {product.badge && <span className="rounded-full border border-ink px-2.5 py-0.5 text-xs text-ink">{product.badge}</span>}
            {product.bestFor && <span className="text-xs text-muted">{product.bestFor}</span>}
          </div>
          <p className="mt-3 text-2xl font-medium leading-tight tracking-[-0.02em] text-ink">{product.name}</p>
          <p className="mt-2 text-muted">{product.shortDescription}</p>
          {ad && <p className="mt-2 text-xs text-muted">{AD_NOTE}</p>}
          <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-5">
            <div>
              <p className="text-3xl font-medium tracking-[-0.03em] text-ink">
                {formatPrice(best.price)}
                <OldPrice offer={best} />
              </p>
              <p className="text-xs text-muted">
                {retailerName(best)}, {formatDate(best.priceCheckedAt)} – kan ha ändrats
              </p>
            </div>
            <a
              href={affiliateUrl(best, articleSlug)}
              {...linkProps(best)}
              className="rounded-full bg-brand-dark px-6 py-3 text-white transition hover:opacity-85"
            >
              Köp på {retailerName(best)}
            </a>
          </div>
          <OtherOffers others={others} articleSlug={articleSlug} className="" />
        </div>
      </div>
    </aside>
  );
}

/** Shared "Köp på …" link; each style passes its own look. */
function BuyLink({ offer, articleSlug, className, children }: { offer: Offer; articleSlug: string; className: string; children?: ReactNode }) {
  return (
    <a href={affiliateUrl(offer, articleSlug)} {...linkProps(offer)} className={className}>
      {children ?? <>Köp på {retailerName(offer)}</>}
    </a>
  );
}

/** Lekfull: a round white card with a tilted sticker, the image on a soft blob and a big bouncy button. */
function LekfullCard({ product, best, others, articleSlug, ad }: Props) {
  return (
    <aside id={`produkt-${product.id}`} className="not-prose relative my-10 scroll-mt-24 rounded-[2rem] bg-surface p-6 shadow-md md:p-7">
      {product.badge && (
        <p className="absolute -top-4 left-6 -rotate-6 rounded-full bg-[var(--accent)] px-4 py-1.5 text-sm font-extrabold text-ink shadow-sm">{product.badge}</p>
      )}
      <div className="grid gap-6 sm:grid-cols-[11rem_1fr]">
        <div className="rounded-[1.5rem] bg-brand-soft p-3">
          <ProductImage product={product} sizes="176px" />
        </div>
        <div className="flex flex-col">
          <p className="font-display text-3xl text-ink">{product.name}</p>
          <p className="mt-2 text-muted">{product.shortDescription}</p>
          {ad && <p className="mt-2 text-xs text-muted">{AD_NOTE}</p>}
          <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-5">
            <div>
              <p className="font-display text-4xl text-brand-dark">
                {formatPrice(best.price)}
                <OldPrice offer={best} />
              </p>
              <p className="text-xs font-semibold text-muted">
                Pris hos {retailerName(best)} {formatDate(best.priceCheckedAt)} – kan ha ändrats
              </p>
            </div>
            <BuyLink
              offer={best}
              articleSlug={articleSlug}
              className="rounded-full bg-brand px-6 py-3.5 font-extrabold text-white shadow-md transition duration-300 hover:-translate-y-1 hover:rotate-1"
            />
          </div>
          <OtherOffers others={others} articleSlug={articleSlug} className="font-semibold" />
        </div>
      </div>
    </aside>
  );
}

/** Exklusiv: a centred dark card in a hairline frame, the price in serif and an outlined button. */
function ExklusivCard({ product, best, others, articleSlug, ad }: Props) {
  return (
    <aside id={`produkt-${product.id}`} className="not-prose my-12 scroll-mt-24 border border-line bg-surface p-8 text-center md:p-10">
      {product.badge && <p className="style-label">{product.badge}</p>}
      <div className="mx-auto mt-5 w-40">
        <ProductImage product={product} sizes="160px" />
      </div>
      <p className="mt-6 font-display text-3xl text-ink">{product.name}</p>
      <p className="mx-auto mt-3 max-w-md font-light text-muted">{product.shortDescription}</p>
      <p className="mt-6 font-display text-4xl text-ink">
        {formatPrice(best.price)}
        <OldPrice offer={best} />
      </p>
      <p className="mt-1 text-[0.7rem] uppercase tracking-[0.2em] text-muted">
        {retailerName(best)} · {formatDate(best.priceCheckedAt)} · kan ha ändrats
      </p>
      <BuyLink
        offer={best}
        articleSlug={articleSlug}
        className="mt-7 inline-block border border-[var(--accent)] px-9 py-4 text-xs uppercase tracking-[0.32em] text-ink transition hover:bg-[var(--accent)] hover:text-page"
      />
      {ad && <p className="mt-5 text-xs text-muted">{AD_NOTE}</p>}
      <OtherOffers others={others} articleSlug={articleSlug} className="justify-center" />
    </aside>
  );
}

/** Bento: a white tile with an image tile, the details, and the price and button in their own tile. */
function BentoCard({ product, best, others, articleSlug, ad }: Props) {
  return (
    <aside id={`produkt-${product.id}`} className="not-prose my-10 scroll-mt-28 rounded-[1.75rem] bg-surface p-2 shadow-sm">
      <div className="grid gap-2 sm:grid-cols-[12rem_1fr]">
        <div className="rounded-[1.35rem] bg-page p-4">
          <ProductImage product={product} sizes="192px" />
        </div>
        <div className="flex flex-col p-4">
          <div className="flex flex-wrap items-center gap-2">
            {product.badge && <span className="rounded-full bg-ink px-2.5 py-1 text-xs font-semibold text-white">{product.badge}</span>}
            {product.bestFor && <span className="rounded-full bg-page px-2.5 py-1 text-xs font-semibold text-muted">{product.bestFor}</span>}
          </div>
          <p className="mt-3 text-xl font-extrabold tracking-tight text-ink">{product.name}</p>
          <p className="mt-1 text-sm text-muted">{product.shortDescription}</p>
          {ad && <p className="mt-2 text-xs text-muted">{AD_NOTE}</p>}
          <OtherOffers others={others} articleSlug={articleSlug} className="font-semibold" />
        </div>
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-4 rounded-[1.35rem] bg-page p-4">
        <div>
          <p className="text-3xl font-extrabold tracking-tight text-ink">
            {formatPrice(best.price)}
            <OldPrice offer={best} />
          </p>
          <p className="text-xs font-semibold text-muted">
            {retailerName(best)}, {formatDate(best.priceCheckedAt)} – kan ha ändrats
          </p>
        </div>
        <BuyLink offer={best} articleSlug={articleSlug} className="rounded-xl bg-ink px-5 py-3 font-semibold text-white transition hover:bg-brand" />
      </div>
    </aside>
  );
}

/** Retro: a ticket with a dashed tear line, the price in a round stamp and a pressed-in button. */
function RetroCard({ product, best, others, articleSlug, ad }: Props) {
  return (
    <aside id={`produkt-${product.id}`} className="not-prose my-10 scroll-mt-24 rounded-2xl border-2 border-ink bg-surface">
      <div className="grid sm:grid-cols-[11rem_1fr]">
        <div className="border-b-2 border-dashed border-ink p-5 sm:border-b-0 sm:border-r-2">
          <ProductImage product={product} sizes="176px" />
        </div>
        <div className="flex flex-col p-6">
          {product.badge && <p className="style-label text-brand">{product.badge}</p>}
          <p className="mt-1 font-display text-3xl leading-tight text-ink">{product.name}</p>
          <p className="mt-2 text-muted">{product.shortDescription}</p>
          {ad && <p className="mt-2 text-xs text-muted">{AD_NOTE}</p>}
          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-5">
            <div className="flex items-center gap-4">
              <p className="grid size-24 shrink-0 -rotate-6 place-items-center rounded-full border-2 border-ink bg-[var(--accent)] text-center font-display text-xl leading-none text-ink">
                {formatPrice(best.price)}
              </p>
              <p className="text-sm text-muted">
                Hos {retailerName(best)}
                <br />
                {formatDate(best.priceCheckedAt)}, kan ha ändrats
              </p>
            </div>
            <BuyLink
              offer={best}
              articleSlug={articleSlug}
              className="rounded-full border-2 border-ink bg-brand px-6 py-3 font-bold text-white shadow-[0_4px_0_0_var(--ink)] transition hover:translate-y-0.5 hover:shadow-[0_2px_0_0_var(--ink)]"
            />
          </div>
          <OtherOffers others={others} articleSlug={articleSlug} className="font-semibold" />
        </div>
      </div>
    </aside>
  );
}

/** Glas: a frosted card with the image on a lighter pane and a colour-gradient button. */
function GlasCard({ product, best, others, articleSlug, ad }: Props) {
  return (
    <aside id={`produkt-${product.id}`} className="glass not-prose relative my-10 scroll-mt-28 rounded-[2rem] p-5 md:p-6">
      {product.badge && (
        <p className="absolute -top-3 left-6 rounded-full bg-gradient-to-r from-brand to-brand-dark px-3 py-1 text-xs font-semibold text-white">{product.badge}</p>
      )}
      <div className="grid gap-6 sm:grid-cols-[11rem_1fr]">
        <div className="rounded-[1.5rem] bg-white/70 p-3">
          <ProductImage product={product} sizes="176px" />
        </div>
        <div className="flex flex-col">
          <p className="text-xl font-bold tracking-tight text-ink">{product.name}</p>
          <p className="mt-1 text-sm text-muted">{product.shortDescription}</p>
          {ad && <p className="mt-2 text-xs text-muted">{AD_NOTE}</p>}
          <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-5">
            <div>
              <p className="text-3xl font-bold tracking-tight text-ink">
                {formatPrice(best.price)}
                <OldPrice offer={best} />
              </p>
              <p className="text-xs text-muted">
                Pris hos {retailerName(best)} {formatDate(best.priceCheckedAt)} – kan ha ändrats
              </p>
            </div>
            <BuyLink
              offer={best}
              articleSlug={articleSlug}
              className="rounded-full bg-gradient-to-r from-brand to-brand-dark px-6 py-3 font-semibold text-white shadow-md transition hover:brightness-110"
            />
          </div>
          <OtherOffers others={others} articleSlug={articleSlug} className="" />
        </div>
      </div>
    </aside>
  );
}
