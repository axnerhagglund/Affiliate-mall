import Link from "next/link";
import { site } from "@/config/sites";
import { BREEDER_MAP_PATH, breederMap } from "@/lib/nav";
import { style } from "@/lib/style";
import { Chevron } from "./Chevron";
import { Kicker } from "./Kicker";

/** Full-width call to action (mainCta in the site config), in the site's design style. */
export function MainCtaBand() {
  const cta = site.mainCta;
  if (style === "modern") {
    return (
      <section className="relative isolate overflow-hidden border-y border-ink bg-brand text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[repeating-linear-gradient(135deg,rgb(255_255_255/0.07)_0_2px,transparent_2px_18px)]"
        />
        <div className="mx-auto grid max-w-6xl items-end gap-8 px-4 py-16 md:grid-cols-[1fr_auto]">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-white/80">{cta.kicker}</p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-extrabold leading-tight md:text-5xl">{cta.title}</h2>
            <p className="mt-4 max-w-xl text-white/85">{cta.text}</p>
          </div>
          <Link
            href={cta.href}
            className="group inline-flex items-center gap-3 justify-self-start rounded-md bg-ink px-6 py-3.5 font-semibold text-white hover:bg-white hover:text-ink"
          >
            {cta.label}
            <span aria-hidden="true" className="font-mono transition group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </section>
    );
  }
  if (style === "lekfull") {
    return (
      <section className="relative bg-ink text-white">
        <svg aria-hidden="true" className="absolute inset-x-0 top-0 h-10 w-full text-page" viewBox="0 0 1440 60" preserveAspectRatio="none">
          <path fill="currentColor" d="M0,0 L1440,0 L1440,30 C1320,60 1200,0 1080,30 S840,60 720,30 S480,0 360,30 S120,60 0,30 Z" />
        </svg>
        <div className="mx-auto max-w-3xl px-4 pb-20 pt-24 text-center">
          <p className="inline-block -rotate-2 rounded-full bg-[var(--accent)] px-4 py-1.5 text-sm font-extrabold text-ink">{cta.kicker}</p>
          <h2 className="mt-6 font-display text-5xl md:text-7xl">{cta.title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/80">{cta.text}</p>
          <Link
            href={cta.href}
            className="mt-9 inline-block rounded-full bg-[var(--accent)] px-8 py-4 font-extrabold text-ink transition duration-300 hover:-translate-y-1 hover:rotate-1"
          >
            {cta.label}
          </Link>
        </div>
      </section>
    );
  }
  if (style === "exklusiv") {
    return (
      <section className="px-4 py-20 md:py-28">
        <div className="mx-auto max-w-3xl border border-line px-8 py-14 text-center md:px-16">
          <p className="style-label">{cta.kicker}</p>
          <h2 className="mt-5 font-display text-4xl italic leading-tight text-ink md:text-6xl">{cta.title}</h2>
          <p className="mx-auto mt-6 max-w-lg font-light leading-relaxed text-muted">{cta.text}</p>
          <Link
            href={cta.href}
            className="mt-10 inline-block border border-[var(--accent)] px-9 py-4 text-xs uppercase tracking-[0.32em] text-ink transition hover:bg-[var(--accent)] hover:text-page"
          >
            {cta.label}
          </Link>
        </div>
      </section>
    );
  }
  if (style === "bento") {
    return (
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="relative isolate grid gap-8 overflow-hidden rounded-[2rem] bg-ink p-10 text-white md:grid-cols-[1.4fr_1fr] md:items-end md:p-14">
          <div aria-hidden="true" className="absolute -right-20 -top-24 -z-10 size-80 rounded-full bg-brand opacity-60 blur-3xl" />
          <div>
            <p className="style-label text-white/70">{cta.kicker}</p>
            <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">{cta.title}</h2>
          </div>
          <div>
            <p className="text-white/75">{cta.text}</p>
            <Link href={cta.href} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-ink transition hover:bg-brand hover:text-white">
              {cta.label} <Chevron />
            </Link>
          </div>
        </div>
      </section>
    );
  }
  if (style === "retro") {
    return (
      <section className="relative isolate overflow-hidden border-y-2 border-ink bg-brand text-white">
        <div aria-hidden="true" className="sunburst absolute inset-x-0 -bottom-1/2 -z-10 h-[150%] opacity-60" />
        <div className="mx-auto max-w-3xl px-4 py-20 text-center">
          <p className="style-label text-white/85">{cta.kicker}</p>
          <h2 className="mt-4 font-display text-5xl leading-tight md:text-6xl">{cta.title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/85">{cta.text}</p>
          <Link
            href={cta.href}
            className="mt-9 inline-block rounded-full border-2 border-ink bg-[var(--accent)] px-8 py-4 font-bold text-ink shadow-[0_4px_0_0_var(--ink)] transition hover:translate-y-0.5 hover:shadow-[0_2px_0_0_var(--ink)]"
          >
            {cta.label}
          </Link>
        </div>
      </section>
    );
  }
  if (style === "glas") {
    return (
      <section className="px-4 py-16">
        <div className="glass mx-auto max-w-4xl rounded-[2.5rem] px-8 py-14 text-center md:px-16">
          <p className="style-label text-brand">{cta.kicker}</p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-ink md:text-6xl">{cta.title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted">{cta.text}</p>
          <Link
            href={cta.href}
            className="mt-9 inline-block rounded-full bg-gradient-to-r from-brand to-brand-dark px-8 py-4 font-semibold text-white shadow-md transition hover:brightness-110"
          >
            {cta.label}
          </Link>
        </div>
      </section>
    );
  }
  if (style === "studio") {
    return (
      <section className="bg-page">
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
          <div className="grid gap-8 border-t border-ink pt-6 md:grid-cols-3">
            <p className="text-[0.95rem] text-ink">{cta.kicker}</p>
            <div className="md:col-span-2">
              <h2 className="font-display text-4xl leading-[1.04] text-ink md:text-7xl">{cta.title}</h2>
              <p className="mt-6 max-w-xl text-lg text-muted">{cta.text}</p>
              <Link href={cta.href} className="mt-8 inline-block rounded-full bg-brand-dark px-6 py-3 text-white transition hover:opacity-85">
                {cta.label}
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }
  if (style === "skog") {
    return (
      <section className="bg-brand-dark text-page">
        <div className="mx-auto max-w-3xl px-4 py-20 text-center md:py-24">
          <p className="style-label text-[var(--accent)]">{cta.kicker}</p>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">{cta.title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-page/80">{cta.text}</p>
          <Link
            href={cta.href}
            className="mt-9 inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-7 py-3.5 font-semibold text-brand-dark transition hover:brightness-95"
          >
            {cta.label} <Chevron />
          </Link>
        </div>
      </section>
    );
  }
  if (style === "nordisk") {
    return (
      <section className="bg-brand-soft/70">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-end md:py-28">
          <div>
            <p className="style-label text-muted">{cta.kicker}</p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-ink md:text-6xl">{cta.title}</h2>
          </div>
          <div>
            <p className="text-lg text-muted">{cta.text}</p>
            <Link href={cta.href} className="mt-7 inline-block rounded-full bg-ink px-7 py-3.5 font-medium text-white hover:bg-brand-dark">
              {cta.label}
            </Link>
          </div>
        </div>
      </section>
    );
  }
  if (style === "utomhus") {
    return (
      <section className="topo border-y-4 border-[var(--accent)] bg-ink text-page">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          <p className="font-mono text-sm font-bold uppercase tracking-[0.18em] text-[var(--accent)]">▲ {cta.kicker}</p>
          <h2 className="mt-3 max-w-3xl font-display text-4xl font-extrabold uppercase leading-[0.95] md:text-7xl">{cta.title}</h2>
          <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="max-w-xl text-lg text-page/80">{cta.text}</p>
            <Link
              href={cta.href}
              className="shrink-0 self-start border-2 border-[var(--accent)] bg-[var(--accent)] px-7 py-3.5 font-bold uppercase tracking-wide text-ink transition hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_var(--page)]"
            >
              {cta.label}
            </Link>
          </div>
        </div>
      </section>
    );
  }
  if (style === "magasin") {
    return (
      <section className="px-4 py-14">
        <div className="mx-auto max-w-3xl border-y-[3px] border-double border-ink py-12 text-center">
          <p className="style-label text-brand-dark">{cta.kicker}</p>
          <h2 className="mt-3 font-display text-4xl italic leading-tight text-ink md:text-5xl">{cta.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted">{cta.text}</p>
          <Link href={cta.href} className="mt-8 inline-block bg-ink px-7 py-3.5 font-semibold tracking-wide text-page hover:bg-brand-dark">
            {cta.label}
          </Link>
        </div>
      </section>
    );
  }
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">{cta.kicker}</p>
        <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">{cta.title}</h2>
        <p className="mt-4 text-white/80">{cta.text}</p>
        <Link
          href={cta.href}
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark"
        >
          {cta.label} <Chevron />
        </Link>
      </div>
    </section>
  );
}

/** Light full-width call to action for the breeder map; nothing when the module is off. */
export function BreederBand() {
  if (!breederMap) return null;
  const cta = breederMap.cta;
  return (
    <section className="border-t border-line bg-brand-soft">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-12 md:flex-row md:items-center">
        <div>
          <Kicker>{cta.kicker}</Kicker>
          <h2 className="mt-2 font-display text-2xl font-semibold text-ink md:text-3xl">{cta.title}</h2>
          <p className="mt-2 text-muted">{cta.text}</p>
        </div>
        <Link
          href={BREEDER_MAP_PATH}
          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark"
        >
          {cta.label} <Chevron />
        </Link>
      </div>
    </section>
  );
}
