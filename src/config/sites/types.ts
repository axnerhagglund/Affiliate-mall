/**
 * Everything that differs between sites lives in a SiteConfig plus the site's
 * content folder (src/content/<slug>) and data folder (src/data/<slug>).
 * Shared code never names a niche: it reads it from here.
 */
export type Category = {
  /** URL segment, e.g. "kopguider". */
  slug: string;
  /** Shown as the category page H1, on cards and in the footer. */
  title: string;
  /** Short label for the header menu, e.g. "Köpguider". */
  navLabel: string;
  /** One or two sentences: the category page intro and the menu text. */
  description: string;
  /** Articles in this category get the expert disclaimer (for example health or money). */
  disclaimer?: boolean;
};

export type FaqItem = { question: string; answer: string };

type CtaText = { kicker: string; title: string; text: string };

/** Optional: a map of breeders from a breed club's lists, at /uppfodare. Made for dog breed sites. */
export type BreederMapModule = {
  /** Header button and links, e.g. "Hitta uppfödare". */
  navLabel: string;
  /** Band on the home page and box under articles. */
  cta: CtaText & { label: string };
};

/** Optional: registration and health statistics from stats.json, at /statistik. Made for dog breed sites. */
export type StatisticsModule = {
  /** Header and footer link, e.g. "Statistik". */
  navLabel: string;
};

/**
 * The site's design style: typefaces, shapes and the layout of the hero, header,
 * cards, product cards, call-to-action bands, footer and article top.
 * - "naturlig": soft and rounded, serif headings.
 * - "modern": technical data-sheet look, sharp corners, numbered lists, mono figures.
 * - "magasin": editorial look on paper, serif throughout, rules and a drop cap.
 * - "nordisk": Nordic minimal, light and airy, large light headings, almost no frames, images first.
 * - "utomhus": rugged outdoor look, dark earth tones, condensed upper-case headings, gear-tag labels.
 * - "skog": white page, dark bands from primaryDark, accent buttons on dark areas, bold rounded sans, icon tiles.
 * - "studio": stark black and white, huge medium-weight grotesk headings, ruled section rows, pill buttons, a scrolling category line.
 * - "lekfull": playful colour blocks, heavy condensed headings, wavy edges, tilted stickers, round tiles.
 * - "exklusiv": dark luxury, thin serif headings, hairline frames, wide-spaced small capitals.
 * - "bento": a grid of rounded tiles of different sizes on cool grey, floating pill menu.
 * - "retro": seventies warmth, chunky serif, arch-shaped images, sunburst and stripes.
 * - "glas": soft colour mesh behind frosted, translucent cards and a floating glass menu.
 * Colours still come from themeColors. See docs/02-konfiguration.md.
 */
export type SiteStyle = "naturlig" | "modern" | "magasin" | "nordisk" | "utomhus" | "skog" | "studio" | "lekfull" | "exklusiv" | "bento" | "retro" | "glas";

export type SiteConfig = {
  /** Folder name under src/content and src/data, and the value of the SITE env variable. */
  slug: string;
  /** The niche in running text, lower case: "golden retriever", "kaffebryggare". */
  topic: string;
  /** Short form of the topic in running text: "golden", "bryggare". */
  topicShort: string;
  /** Canonical origin without trailing slash, e.g. "https://example.se". */
  domain: string;
  siteName: string;
  /** For the copyright line. A fixed year keeps the pages static (no clock read at render). */
  foundedYear: number;
  /** Default meta description for the home page. */
  description: string;
  /** Design style, chosen by the site owner in the start questions (docs/stilar.md). See SiteStyle. */
  style: SiteStyle;
  /**
   * The logo, two SVG files in public/ (usually public/images/<slug>/). Required: every site has one.
   * `mark` is the full logo (symbol on its own background), shown next to the site name in the header
   * and footer. `icon` is the symbol alone in light colours, drawn on `primary` for the favicon, the iOS
   * icon, the share image and the logo in structured data. See docs/05-bilder.md#logga.
   */
  logo: { mark: string; icon: string };
  themeColors: {
    /** Buttons, links and small labels. Needs 4.5:1 contrast against white. */
    primary: string;
    /** Decorative accent, only on dark backgrounds and photos (kickers, highlights). */
    accent: string;
    /** Darker shade for hover and headings. */
    primaryDark: string;
    /** Light tint for cards and callouts. */
    soft: string;
  };
  hero: {
    title: string;
    /** Part of the title shown in the accent colour, e.g. the topic. */
    highlight?: string;
    lead: string;
    /** Path under /public, or null for the drawn placeholder until an image exists. */
    image: string | null;
    /** Horizontal focus of the hero image in percent (where the subject is), kept in view on narrow screens. */
    imageFocusX?: number;
    imageAlt: string;
  };
  /**
   * The pillar page: the big guide to the topic, from src/content/<slug>/pillar.mdx,
   * served at /<slug>. `navLabel` is its menu item ("Om rasen", "Guide"),
   * `guideName` how running text names it ("rasguiden", "guiden").
   */
  pillar: { slug: string; navLabel: string; guideName: string };
  categories: Category[];
  /** Header button. Defaults to the breeder map when that module is on, else to mainCta. */
  headerCta?: { href: string; label: string };
  /** The dark call to action on the home page. */
  mainCta: CtaText & { href: string; label: string };
  /** Shown on the home page, with FAQPage structured data. */
  faq: FaqItem[];
  /** Short notice at the top of articles with products and in the footer. */
  affiliateDisclosure: string;
  /** Callout at the top of articles in categories with `disclaimer`, e.g. "ersätter inte en veterinär". */
  disclaimer: { title: string; text: string };
  /** One line for llms.txt on where the facts come from, e.g. "Fakta bygger på … med källa i varje artikel." */
  sourcesStatement: string;
  /**
   * Who stands behind the site, for Organization structured data, bylines and contact.
   * `email` is also where listed businesses (e.g. kennels) ask to be removed.
   */
  organization: {
    name: string;
    /** The byline. Standard for the network: "Redaktionen på <name>" with authorType "Organization". */
    author: string;
    /**
     * "Organization" when the byline is an editorial team rather than a named
     * person: articles then credit the organization and no Person is published.
     */
    authorType?: "Person" | "Organization";
    /** Standard for the network: hej@<the site's domain>. */
    email?: string;
    /** Profiles that exist (Instagram, Facebook …), canonical URLs only. Used as sameAs. */
    sameAs?: string[];
  };
  /** Optional features. Leave a module out and its page, links and sitemap entry disappear. */
  modules?: {
    breederMap?: BreederMapModule;
    statistics?: StatisticsModule;
  };
};
