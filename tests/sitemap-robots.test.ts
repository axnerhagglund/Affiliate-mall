import assert from "node:assert/strict";
import { test } from "node:test";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { allSites, site } from "@/config/sites";
import { getArticles, getPage } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

const entries = sitemap();
const urls = entries.map((entry) => entry.url);
const published = getArticles({ includeDrafts: false });
const drafts = getArticles({ includeDrafts: true }).filter((doc) => doc.frontmatter.draft);

test("robots.txt allows crawling and points to the sitemap on the site's own domain", () => {
  const { rules, sitemap: sitemapUrl } = robots();
  assert.equal(sitemapUrl, absoluteUrl("/sitemap.xml"));
  assert.ok(String(sitemapUrl).startsWith(new URL(site.domain).origin), `sitemap-länken ${sitemapUrl} ligger inte på ${site.domain}`);
  const list = Array.isArray(rules) ? rules : [rules];
  const all = list.find((rule) => rule.userAgent === "*");
  assert.ok(all, "robots.txt saknar en regel för User-agent: *");
  assert.equal(all.allow, "/");
  assert.equal(all.disallow, undefined, "robots.txt ska inte blockera något: utkast hålls borta med noindex");
});

test("the sitemap lists the home page and every published article, once, on the site's domain", () => {
  assert.ok(urls.includes(absoluteUrl("/")), "startsidan saknas i sitemapen");
  for (const doc of published) assert.ok(urls.includes(absoluteUrl(doc.href)), `${doc.href} saknas i sitemapen`);
  assert.equal(new Set(urls).size, urls.length, "samma adress står flera gånger i sitemapen");
  const origin = new URL(site.domain).origin;
  for (const url of urls) assert.ok(url.startsWith(origin), `${url} ligger inte på ${site.domain}`);
});

test("the sitemap leaves out drafts and unpublished pages", () => {
  for (const doc of drafts) assert.ok(!urls.includes(absoluteUrl(doc.href)), `utkastet ${doc.href} står i sitemapen`);
  for (const slug of ["om-oss", "affiliate", "integritetspolicy"]) {
    if (getPage(slug)?.frontmatter.draft !== false) assert.ok(!urls.includes(absoluteUrl(`/${slug}`)), `/${slug} är inte publicerad men står i sitemapen`);
  }
});

test("every real site has its own https domain, not the template's placeholder", () => {
  for (const config of allSites) {
    const url = new URL(config.domain);
    assert.equal(url.protocol, "https:", `${config.slug}: domain ska börja med https://`);
    assert.equal(url.pathname, "/", `${config.slug}: domain ska vara bara domänen, utan sökväg`);
    if (["exempel", "test-site"].includes(config.slug)) continue;
    assert.ok(!url.hostname.endsWith(".example"), `${config.slug}: domain är fortfarande mallens platshållare (${config.domain})`);
  }
});
