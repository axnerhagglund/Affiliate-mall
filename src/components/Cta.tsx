import Link from "next/link";
import { pick } from "@/lib/style";

/** The call to action under articles, in the site's design style. */
export function Cta({ title, text, href, label }: { title: string; text: string; href: string; label: string }) {
  return (
    <section
      className={pick({
        naturlig: "mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl bg-brand-soft p-8 md:flex-row md:items-center",
        modern: "mt-12 flex flex-col items-start justify-between gap-4 border border-ink border-l-[6px] border-l-brand bg-surface p-7 md:flex-row md:items-center",
        magasin: "mt-12 flex flex-col items-start justify-between gap-4 border-y-2 border-ink py-7 md:flex-row md:items-center",
        studio: "mt-16 grid gap-6 border-t border-ink pt-6 md:grid-cols-[1fr_auto] md:items-start [&_h2]:text-3xl [&_h2]:font-medium",
        lekfull: "mt-12 flex flex-col items-start justify-between gap-5 rounded-[2rem] bg-brand p-8 text-white md:flex-row md:items-center md:p-10 [&_h2]:text-3xl [&_h2]:text-white [&_p]:text-white/85",
        exklusiv: "mt-16 flex flex-col items-center gap-6 border-y border-line py-12 text-center [&_h2]:text-3xl [&_h2]:italic",
        bento: "mt-12 flex flex-col items-start justify-between gap-5 rounded-[1.75rem] bg-surface p-8 shadow-sm md:flex-row md:items-center",
        retro: "mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl border-2 border-ink bg-[color-mix(in_srgb,var(--accent)_30%,var(--surface))] p-8 md:flex-row md:items-center",
        glas: "glass mt-12 flex flex-col items-start justify-between gap-5 rounded-[2rem] p-8 md:flex-row md:items-center",
        skog: "mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl bg-brand-dark p-8 text-page md:flex-row md:items-center md:p-10 [&_h2]:text-page [&_p]:text-page/80",
        nordisk: "mt-16 flex flex-col items-start justify-between gap-6 bg-surface p-10 md:flex-row md:items-center",
        utomhus:
          "topo mt-12 flex flex-col items-start justify-between gap-4 border-2 border-ink bg-ink p-8 text-page md:flex-row md:items-center [&_h2]:text-page [&_p]:text-page/75",
      })}
    >
      <div>
        <h2 className="font-display text-xl font-semibold text-ink">{title}</h2>
        <p className="mt-1 text-muted">{text}</p>
      </div>
      <Link
        href={href}
        className={pick({
          naturlig: "shrink-0 rounded-lg bg-brand px-5 py-3 font-semibold text-white hover:bg-brand-dark",
          modern: "shrink-0 rounded-md bg-ink px-5 py-3 font-semibold text-white hover:bg-brand",
          magasin: "shrink-0 bg-ink px-5 py-3 font-semibold text-page hover:bg-brand-dark",
          studio: "shrink-0 rounded-full bg-brand-dark px-6 py-3 text-white transition hover:opacity-85",
          lekfull: "shrink-0 rounded-full bg-white px-6 py-3 font-extrabold text-brand-dark transition hover:-translate-y-0.5 hover:rotate-1",
          exklusiv: "shrink-0 border border-[var(--accent)] px-8 py-3.5 text-xs uppercase tracking-[0.3em] text-ink transition hover:bg-[var(--accent)] hover:text-page",
          bento: "shrink-0 rounded-xl bg-ink px-5 py-3 font-semibold text-white transition hover:bg-brand",
          retro: "shrink-0 rounded-full border-2 border-ink bg-brand px-6 py-3 font-bold text-white transition hover:-translate-y-0.5",
          glas: "shrink-0 rounded-full bg-gradient-to-r from-brand to-brand-dark px-6 py-3 font-semibold text-white shadow-md transition hover:brightness-110",
          skog: "group inline-flex shrink-0 items-center gap-2 rounded-md bg-[var(--accent)] px-5 py-3 font-semibold text-brand-dark transition hover:brightness-95",
          nordisk: "shrink-0 rounded-full bg-ink px-6 py-3 font-medium text-white hover:bg-brand-dark",
          utomhus:
            "shrink-0 border-2 border-ink bg-[var(--accent)] px-5 py-3 font-bold uppercase tracking-wide text-ink shadow-[3px_3px_0_0_var(--page)] hover:-translate-y-0.5",
        })}
      >
        {label}
      </Link>
    </section>
  );
}
