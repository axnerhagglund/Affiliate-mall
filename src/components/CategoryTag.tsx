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
        skog: "inline-block rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-medium text-brand-dark",
      })}
    >
      {title}
    </span>
  );
}
