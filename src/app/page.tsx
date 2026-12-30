import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { Chevron } from "@/components/Chevron";
import { BreederBand, MainCtaBand } from "@/components/CtaBands";
import { Faq } from "@/components/Faq";
import { FeaturedGuides } from "@/components/FeaturedGuides";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Kicker } from "@/components/Kicker";
import { StudioHome } from "@/components/StudioHome";
import { site } from "@/config/sites";
import { getArticles, getArticlesInCategory, getVisibleCategories } from "@/lib/content";
import { BREEDER_MAP_PATH, breederMap, mainNavItems } from "@/lib/nav";
import { pick, style } from "@/lib/style";
import { organizationJsonLd, pageMetadata, siteNavigationJsonLd, websiteJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({ path: "/", title: site.hero.title, description: site.description });

/** The start template. */
export default function Home() {
  const articles = getArticles().filter((doc) => doc.frontmatter.type !== "pillar");
  const featured = articles.filter((doc) => doc.frontmatter.featured).slice(0, 3);
  const latest = articles.slice(0, 6);
  const categoryList = pick({
    naturlig: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
    modern: "mt-8 grid pl-px pt-px sm:grid-cols-2 lg:grid-cols-3",
    magasin: "mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3",
    nordisk: "mt-10 border-t border-line",
    utomhus: "mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
    studio: "",
    lekfull: "lek-tiles mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
    exklusiv: "mt-12 grid border-t border-line sm:grid-cols-2 lg:grid-cols-3",
    bento: "mt-8 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3",
    retro: "mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
    glas: "mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
    skog: "mt-10 grid grid-cols-2 justify-center gap-4 sm:grid-cols-[repeat(auto-fit,minmax(9rem,11.5rem))]",
  });
  const categoryLink = pick({
    naturlig:
      "group flex h-full flex-col rounded-xl border border-line bg-surface p-6 shadow-sm transition hover:border-brand hover:shadow-md",
    modern: "group -ml-px -mt-px flex h-full flex-col gap-2 border border-ink bg-surface p-6 transition hover:bg-brand-soft",
    magasin: "group flex h-full flex-col border-t-2 border-ink py-6",
    nordisk:
      "group grid items-baseline gap-x-10 gap-y-2 border-b border-line py-7 transition hover:pl-2 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_auto]",
    utomhus:
      "group flex h-full flex-col border-2 border-ink bg-surface p-6 shadow-[4px_4px_0_0_var(--ink)] transition hover:-translate-y-0.5 hover:bg-brand-soft",
    studio: "",
    lekfull: "group flex h-full flex-col rounded-[2rem] bg-brand-soft p-7 transition duration-300 hover:-translate-y-1 hover:-rotate-1",
    exklusiv: "group flex h-full flex-col items-center border-b border-line px-6 py-12 text-center transition hover:bg-surface sm:border-r",
    bento: "group flex h-full flex-col rounded-[1.75rem] bg-surface p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md",
    retro: "group flex h-full flex-col items-center rounded-t-[999px] border-2 border-ink bg-surface px-6 pb-8 pt-16 text-center transition hover:bg-[color-mix(in_srgb,var(--accent)_25%,var(--surface))]",
    glas: "glass group flex h-full flex-col rounded-[1.5rem] p-6 transition hover:-translate-y-0.5",
    skog: "group flex h-full flex-col items-center gap-3 rounded-lg border border-line px-3 py-6 text-center transition hover:border-brand-dark hover:bg-surface",
  });
  const categorySection = pick({
    naturlig: "border-y border-line bg-brand-soft/60",
    modern: "border-b border-ink",
    magasin: "border-b border-line",
    nordisk: "",
    utomhus: "border-y-2 border-ink",
    skog: "",
    studio: "",
    lekfull: "",
    exklusiv: "border-y border-line",
    bento: "",
    retro: "border-y-2 border-ink",
    glas: "",
  });

  const categories = (
      <section aria-labelledby="categories" className={categorySection}>
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          {style !== "skog" && <Kicker>Utforska</Kicker>}
          <h2
            id="categories"
            className={style === "skog" ? "text-center font-display text-3xl text-brand-dark" : "mt-2 font-display text-3xl font-semibold text-ink md:text-4xl"}
          >
            Allt om {site.topic}
          </h2>
          <ul className={categoryList}>
            {getVisibleCategories().map((category, index) => {
              const count = getArticlesInCategory(category.slug).length;
              return (
                <li key={category.slug}>
                  <Link href={`/${category.slug}`} className={categoryLink}>
                    {style === "skog" ? (
                      <>
                        <TileIcon index={index} />
                        <span className="text-sm font-medium text-ink">{category.navLabel}</span>
                      </>
                    ) : (
                      <>
                    {style === "modern" && (
                      <span className="font-mono text-xs text-muted">{String(index + 1).padStart(2, "0")}</span>
                    )}
                    {style === "utomhus" && (
                      <span className="font-display text-4xl font-extrabold leading-none text-brand">{String(index + 1).padStart(2, "0")}</span>
                    )}
                    <span
                      className={`block font-display font-semibold text-ink ${style === "nordisk" ? "text-2xl md:text-3xl" : "text-xl"} ${style === "utomhus" ? "mt-3" : ""}`}
                    >
                      {category.title}
                    </span>
                    <span className={`block text-muted ${style === "nordisk" ? "" : "mt-2 text-sm"}`}>{category.description}</span>
                    <span
                      className={
                        style === "nordisk"
                          ? "flex items-center gap-3 whitespace-nowrap text-sm text-muted"
                          : "mt-auto flex items-center justify-between pt-5 text-sm text-muted"
                      }
                    >
                      {count === 1 ? "1 artikel" : `${count} artiklar`}
                      {style === "nordisk" ? (
                        <span aria-hidden="true" className="text-ink transition group-hover:translate-x-1">
                          →
                        </span>
                      ) : (
                        <Chevron className="size-4 text-brand transition group-hover:translate-x-0.5" />
                      )}
                    </span>
                      </>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
  );

  return (
    <>
      {style === "studio" ? (
        <StudioHome featured={featured} latest={latest} />
      ) : (
        <>
        <Hero />
        {style === "skog" && categories}

        {featured.length > 0 && (
          <section aria-labelledby="featured" className={style === "skog" ? "bg-brand-dark text-page" : ""}>
            <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
              <div className="flex items-end justify-between gap-4">
                <div>
                  {style !== "skog" && <Kicker>Börja här</Kicker>}
                  <h2 id="featured" className={`font-display text-3xl font-semibold md:text-4xl ${style === "skog" ? "text-page" : "mt-2 text-ink"}`}>
                    Våra bästa guider
                  </h2>
                </div>
                <Link
                  href="#latest"
                  className={`inline-flex shrink-0 items-center gap-1 text-sm font-semibold ${style === "skog" ? "text-[var(--accent)] hover:text-page" : "text-brand hover:text-brand-dark"}`}
                >
                  Se alla guider <Chevron />
                </Link>
              </div>
              <FeaturedGuides docs={featured} />
            </div>
          </section>
        )}

        {style !== "skog" && categories}

        {latest.length > 0 && (
          <section aria-labelledby="latest" className="mx-auto max-w-6xl px-4 py-16 md:py-20">
            <Kicker>Nytt på sajten</Kicker>
            <h2 id="latest" className="mt-2 scroll-mt-24 font-display text-3xl font-semibold text-ink md:text-4xl">
              Senaste artiklarna
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {latest.map((doc) => (
                <ArticleCard key={doc.href} doc={doc} />
              ))}
            </div>
          </section>
        )}
        </>
      )}

      {site.faq.length > 0 && (
        <div className="border-t border-line bg-surface/60 px-4 py-16 md:py-20">
          <Faq
            items={site.faq}
            kicker="Vanliga frågor"
            heading="Det du undrar över"
            centered
            intro={
              <>
                Fler svar, med mått och källor, finns i{" "}
                <Link href={`/${site.pillar.slug}`} className="font-medium text-brand underline underline-offset-2">
                  {site.pillar.guideName} om {site.topic}
                </Link>
                .
              </>
            }
          />
        </div>
      )}

      <MainCtaBand />
      <BreederBand />

      <JsonLd
        data={[
          organizationJsonLd(),
          websiteJsonLd(),
          siteNavigationJsonLd([
            ...mainNavItems().map((item) => ({ name: item.label, href: item.href })),
            ...(breederMap ? [{ name: breederMap.navLabel, href: BREEDER_MAP_PATH }] : []),
          ]),
        ]}
      />
    </>
  );
}

/** Generic line icons for the category tiles in the skog style, in category order. */
const TILE_ICONS = [
  "M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 1 4 17.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v15h5.5a1.5 1.5 0 0 0 1.5-1.5z",
  "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15.5 8.5l-2 5-5 2 2-5z",
  "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5",
  "M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z",
  "M9 4L3 6.5v13L9 17l6 2.5 6-2.5v-13L15 6.5zM9 4v13M15 6.5v13",
  "M6 3.5h12V21l-6-4-6 4z",
];

function TileIcon({ index }: { index: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-8 text-brand-dark" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={TILE_ICONS[index % TILE_ICONS.length]} />
    </svg>
  );
}
