// Relative import: next.config.ts reads this file too.
import { site, type SiteStyle } from "../config/sites";

export const STYLES: SiteStyle[] = ["naturlig", "modern", "magasin", "nordisk", "utomhus", "skog", "studio", "lekfull", "exklusiv", "bento", "retro", "glas"];

/**
 * The design style this build renders. The SITE_STYLE env variable overrides the
 * site config, so every style can be previewed: SITE_STYLE=magasin npm run dev.
 */
function resolveStyle(): SiteStyle {
  const override = process.env.SITE_STYLE;
  if (override) {
    if (!STYLES.includes(override as SiteStyle)) {
      throw new Error(`Unknown SITE_STYLE "${override}". Known: ${STYLES.join(", ")}`);
    }
    return override as SiteStyle;
  }
  return site.style;
}

export const style = resolveStyle();

/** Picks the value for the current style: pick({ naturlig: a, modern: b, magasin: c }). */
export function pick<T>(byStyle: Record<SiteStyle, T>): T {
  return byStyle[style];
}
