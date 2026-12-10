import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { Chevron } from "@/components/Chevron";
import { BreederBand, MainCtaBand } from "@/components/CtaBands";
import { Faq } from "@/components/Faq";
import { FeaturedGuides } from "@/components/FeaturedGuides";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Kicker } from "@/components/Kicker";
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
  });
  const categorySection = pick({
    naturlig: "border-y border-line bg-brand-soft/60",
    modern: "border-b border-ink",
    magasin: "border-b border-line",
    nordisk: "",
    utomhus: "border-y-2 border-ink",
  });

  return (
    <>
      <Hero />

      {featured.length > 0 && (
        <section aria-labelledby="featured" className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          <div className="flex items-end justify-between gap-4">
            <div>
              <Kicker>Börja här</Kicker>
              <h2 id="featured" className="mt-2 font-display text-3xl font-semibold text-ink md:text-4xl">
                Våra bästa guider
              </h2>
            </div>
            <Link href="#latest" className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand hover:text-brand-dark">
              Se alla guider <Chevron />
            </Link>
          </div>
          <FeaturedGuides docs={featured} />
        </section>
      )}

      <section aria-labelledby="categories" className={categorySection}>
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          <Kicker>Utforska</Kicker>
          <h2 id="categories" className="mt-2 font-display text-3xl font-semibold text-ink md:text-4xl">
            Allt om {site.topic}
          </h2>
          <ul className={categoryList}>
            {getVisibleCategories().map((category, index) => {
              const count = getArticlesInCategory(category.slug).length;
              return (
                <li key={category.slug}>
                  <Link href={`/${category.slug}`} className={categoryLink}>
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
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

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
