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
        })}
      >
        {label}
      </Link>
    </section>
  );
}
