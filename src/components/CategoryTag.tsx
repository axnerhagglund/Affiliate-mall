import { pick } from "@/lib/style";

export function CategoryTag({ title }: { title: string }) {
  return (
    <span
      className={pick({
        naturlig: "inline-block rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-medium text-brand-dark",
        modern: "inline-block border border-ink px-2 py-0.5 font-mono text-[0.7rem] uppercase tracking-wider text-ink",
        magasin: "style-label inline-block text-brand-dark",
        nordisk: "inline-block text-sm text-muted",
        utomhus: "style-label inline-block bg-ink px-2 py-0.5 text-page",
        studio: "inline-block rounded-full border border-ink px-2.5 py-0.5 text-xs text-ink",
        lekfull: "inline-block -rotate-2 rounded-full bg-[color-mix(in_srgb,var(--accent)_55%,white)] px-3 py-1 text-xs font-extrabold text-ink",
        exklusiv: "style-label inline-block",
        bento: "inline-block rounded-full border border-line bg-page px-2.5 py-1 text-xs font-semibold text-ink",
        retro: "inline-block rounded-full border-2 border-ink bg-[color-mix(in_srgb,var(--accent)_45%,var(--surface))] px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-ink",
        glas: "inline-block rounded-full border border-white/80 bg-white/60 px-3 py-1 text-xs font-semibold text-ink backdrop-blur",
        skog: "inline-block rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-medium text-brand-dark",
      })}
    >
      {title}
    </span>
  );
}
