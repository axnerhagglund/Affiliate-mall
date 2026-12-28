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
