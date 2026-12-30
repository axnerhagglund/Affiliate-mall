import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { allSites } from "@/config/sites";

test("every site has a logo: a mark and an icon, both SVG files in public/", () => {
  for (const site of allSites) {
    for (const src of [site.logo.mark, site.logo.icon]) {
      const target = path.join(process.cwd(), "public", src);
      assert.ok(src.endsWith(".svg"), `${site.slug}: ${src} ska vara en SVG`);
      assert.ok(fs.existsSync(target), `${site.slug}: ${src} finns inte i public/`);
      const svg = fs.readFileSync(target, "utf8");
      assert.match(svg, /<svg[^>]*viewBox="0 0 64 64"/, `${site.slug}: ${src} ska ha viewBox="0 0 64 64"`);
      assert.doesNotMatch(svg, /<(text|image|script|foreignObject)\b/, `${site.slug}: ${src} får inte innehålla text, inbäddade bilder eller skript`);
    }
    assert.notEqual(site.logo.mark, site.logo.icon, `${site.slug}: mark och icon ska vara olika filer`);
  }
});
