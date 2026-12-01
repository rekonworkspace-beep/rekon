// Pings IndexNow (Bing, Yandex and others) with pages whose lastmod is recent. Run after a production deploy.
//   SITE_ENV=production INDEXNOW_KEY=... npm run indexnow            (pages changed in the last 2 days)
//   npm run indexnow -- --since=2026-12-01 --dry-run
// The key file public/<key>.txt is written by `npm run assets` when INDEXNOW_KEY is set.
import { site } from "../content/site";
import { publishedPosts } from "../lib/blog";
import { abs, pages, type PageKey } from "../lib/seo";

const key = process.env.INDEXNOW_KEY;
const dry = process.argv.includes("--dry-run");
const sinceArg = process.argv.find((a) => a.startsWith("--since="))?.split("=")[1];
const since = sinceArg ?? new Date(Date.now() - 2 * 86400_000).toISOString().slice(0, 10);

const entries: { url: string; lastmod: string }[] = (["home", "office-space-hsr-layout", "pricing", "privacy"] as PageKey[]).map((k) => ({
  url: abs(pages[k].path), lastmod: pages[k].lastmod,
}));
for (const p of publishedPosts()) entries.push({ url: abs(`/blog/${p.slug}`), lastmod: p.dateUpdated });

const urlList = entries.filter((e) => e.lastmod >= since).map((e) => e.url);
console.log(`IndexNow: ${urlList.length} changed URL(s) since ${since}`);
urlList.forEach((u) => console.log(`  ${u}`));

if (!key) { console.log("INDEXNOW_KEY is not set, nothing sent."); process.exit(0); }
if (process.env.SITE_ENV !== "production" && !dry) { console.log("Not production, nothing sent."); process.exit(0); }
if (!urlList.length) process.exit(0);
if (dry) { console.log("Dry run, nothing sent."); process.exit(0); }

const host = new URL(site.url).hostname;
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `${site.url}/${key}.txt`, urlList }),
});
console.log(`IndexNow responded ${res.status}`);
if (res.status >= 400) process.exit(1);
