import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { allSites, type SiteStyle } from "@/config/sites";

const STYLES: SiteStyle[] = ["naturlig", "modern", "magasin"];

test("every design style has its fonts and its colours", () => {
  const css = fs.readFileSync(path.join(process.cwd(), "src", "app", "globals.css"), "utf8");
  for (const style of STYLES) {
    assert.ok(fs.existsSync(path.join(process.cwd(), "src", "app", "fonts", `${style}.ts`)), `missing src/app/fonts/${style}.ts`);
    if (style !== "naturlig") assert.ok(css.includes(`[data-style="${style}"] {`), `missing [data-style="${style}"] in globals.css`);
  }
});

test("every site uses a known design style", () => {
  for (const site of allSites) assert.ok(STYLES.includes(site.style ?? "naturlig"), `${site.slug}: unknown style "${site.style}"`);
});
