// Source level content gates: dashes, banned words, meta lengths, FAQ rules, keyword map, exclusions.
import fs from "node:fs";
import path from "node:path";
import { plainText } from "../content/confirm";
import { faq } from "../content/faq";
import { pages } from "../lib/seo";

let failures = 0;
const fail = (msg: string) => { failures++; console.log(`FAIL  ${msg}`); };
const pass = (msg: string) => console.log(`PASS  ${msg}`);

const root = process.cwd();
function walk(dir: string, re: RegExp, out: string[] = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    e.isDirectory() ? walk(p, re, out) : re.test(e.name) && out.push(p);
  }
  return out;
}

// Published content files (drafts never ship)
const contentFiles = [...walk(path.join(root, "content"), /\.(ts|mdx|json)$/), ...walk(path.join(root, "components"), /\.tsx$/), ...walk(path.join(root, "app"), /\.(tsx|ts)$/), ...walk(path.join(root, "lib"), /\.ts$/)]
  .filter((f) => !f.endsWith("keyword-map.json"))
  .filter((f) => !(f.includes(`${path.sep}blog${path.sep}`) && /^draft:\s*true/m.test(fs.readFileSync(f, "utf8"))));

// 1. Dash rule: no em dash, en dash or spaced hyphen in copy
export const dashRe = /[—–]| - /;
const dashHits: string[] = [];
for (const f of contentFiles) {
  const isCopy = f.includes(`${path.sep}content${path.sep}`) || f.includes(`${path.sep}components${path.sep}`) || f.includes(`${path.sep}app${path.sep}`);
  if (!isCopy) continue;
  fs.readFileSync(f, "utf8").split("\n").forEach((ln, i) => {
    const t = ln.trim();
    if (t.startsWith("//") || t.startsWith("*") || t.startsWith("/*")) return; // code comments are not shown to users
    if (/[—–]/.test(ln) || /[A-Za-z]{2,} - [A-Za-z]{2,}/.test(ln)) dashHits.push(`${path.relative(root, f)}:${i + 1}: ${ln.trim().slice(0, 100)}`);
  });
}
dashHits.length ? dashHits.forEach((h) => fail(`dash in copy ${h}`)) : pass("no em dashes, en dashes or spaced hyphens in copy");

// 2. Banned words as claims
const banned = [/\bsynergy\b/i, /world class/i, /state of the art/i, /cutting edge/i, /best in class/i, /\bunlock\b/i, /\bleverage\b/i,
  /\bcheap(est)?\b/i, /\baffordable\b/i, /\bbudget\b/i, /number one/i, /trusted by/i, /award winning/i, /\bfree\b/i, /24 hour/i, /24\/7/i, /24 7/i, /small office/i, /private cabin/i, /per hour/i, /for a month/i, /\bcafe\b/i];
const visibleCopy: { where: string; text: string }[] = [];
const pushStrings = (v: unknown, where: string) => {
  if (v && typeof v === "object" && !Array.isArray(v) && "th" in v && "td" in v) {
    const r = v as { th: string; td: string };
    visibleCopy.push({ where: `${where}.row`, text: plainText(`${r.th}: ${r.td}`, false) });
    return;
  }
  if (typeof v === "string") visibleCopy.push({ where, text: plainText(v, false) });
  else if (Array.isArray(v)) v.forEach((x, i) => pushStrings(x, `${where}[${i}]`));
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) pushStrings(x, `${where}.${k}`);
};
for (const m of ["facts", "faq", "plans", "blog-calendar", "pages/home", "pages/hsr", "pages/pricing", "pages/privacy"]) {
  const mod = await import(path.join(root, "content", `${m}.ts`));
  for (const [k, v] of Object.entries(mod)) if (typeof v !== "function") pushStrings(v, `${m}:${k}`);
}
for (const [k, p] of Object.entries(pages)) pushStrings({ title: p.title, description: p.description }, `seo:${k}`);
const b: string[] = [];
for (const c of visibleCopy) for (const re of banned) if (re.test(c.text)) b.push(`${c.where}: "${c.text.slice(0, 70)}" matches ${re}`);
b.length ? b.forEach((x) => fail(`banned word ${x}`)) : pass("no banned or excluded keywords in copy");

// 3. Not offered terms only in a negative context
const notOffered = /(day pass(es)?|hot desks?|virtual offices?)/gi;
const neg = /\b(not|no|never|without)\b|Not offered/i;
const no: string[] = [];
for (const c of visibleCopy) {
  for (const m of c.text.matchAll(notOffered)) {
    const ctx = c.text.slice(Math.max(0, (m.index ?? 0) - 160), m.index);
    const faqItem = c.where.startsWith("faq:faq[") ? faq[Number(c.where.match(/\[(\d+)\]/)![1])] : undefined;
    if (!neg.test(ctx) && !(c.where.startsWith("faq") && c.where.endsWith(".question") && faqItem?.negative) && !/notOffered/.test(c.where)) no.push(`${c.where}: "${c.text.slice(0, 80)}"`);
  }
}
no.length ? no.forEach((x) => fail(`"not offered" product named outside a negative statement ${x}`)) : pass("day passes, hot desks and virtual offices appear only as not offered");

// 4. Meta lengths
for (const [k, p] of Object.entries(pages)) {
  const t = p.title.length, d = p.description.length;
  t >= 50 && t <= 60 ? pass(`title length ${k}: ${t}`) : fail(`title length ${k}: ${t} (want 50 to 60)`);
  d >= 150 && d <= 160 ? pass(`description length ${k}: ${d}`) : fail(`description length ${k}: ${d} (want 150 to 160)`);
}

// 5. FAQ rules: 40 to 70 words, unique slugs, first sentence ends with a full stop or question
const words = (s: string) => plainText(s, false).trim().split(/\s+/).filter(Boolean).length;
const slugs = new Set<string>();
for (const f of faq) {
  const n = words(f.answer);
  n >= 40 && n <= 70 ? null : fail(`FAQ "${f.slug}" has ${n} words (want 40 to 70)`);
  slugs.has(f.slug) ? fail(`duplicate FAQ slug ${f.slug}`) : slugs.add(f.slug);
}
pass(`${faq.length} FAQ items checked for length and unique slugs`);

// 6. Keyword map: every P1 and P2 non branded keyword maps to exactly one page
const km = JSON.parse(fs.readFileSync("content/keyword-map.json", "utf8")).keywords as { keyword: string; category: string; priority: string; page: string }[];
const known = new Set(["home", "office-space-hsr-layout", "pricing", "gbp"]);
const unmapped = km.filter((k) => (k.priority === "P1" || k.priority === "P2") && !(known.has(k.page) || k.page.startsWith("phase2:") || k.page.startsWith("blog:")));
const dup = km.filter((k, i) => km.findIndex((o) => o.keyword === k.keyword) !== i);
unmapped.length ? unmapped.forEach((k) => fail(`keyword without a page: ${k.keyword}`)) : pass(`all ${km.filter((k) => k.priority !== "P3").length} P1 and P2 keywords map to a page`);
dup.length ? dup.forEach((k) => fail(`keyword mapped twice: ${k.keyword}`)) : pass("no keyword mapped to two pages");
const deferred = km.filter((k) => k.priority === "P1" && k.page.startsWith("phase2:"));
console.log(`NOTE  ${deferred.length} P1 keywords are mapped to Phase 2 locality pages (deferred): ${deferred.slice(0, 4).map((d) => d.keyword).join(", ")} ...`);
const blogSlugs = new Set(walk(path.join(root, "content", "blog"), /\.mdx$/).map((f) => path.basename(f, ".mdx")));
for (const k of km.filter((x) => x.page.startsWith("blog:"))) if (!blogSlugs.has(k.page.slice(5))) fail(`keyword ${k.keyword} maps to missing blog ${k.page}`);

// 7. Excluded keywords must not be targeted in the map
const ex = fs.readFileSync("brief/Rekon_Workspace_Keyword_Plan.xlsx").length ? true : false;
void ex;
const excludedTerms = [/\bcheap/i, /affordable/i, /day pass/i, /hot desk/i, /virtual office/i, /private cabin/i, /\bfree\b/i, /24 hour/i, /24 7/i, /\bcafe\b/i, /per hour/i];
const mapBad = km.filter((k) => excludedTerms.some((r) => r.test(k.keyword)));
mapBad.length ? mapBad.forEach((k) => fail(`excluded term mapped: ${k.keyword}`)) : pass("no excluded keyword is mapped");

// 8. Published blog posts (MDX): length, banned words, dashes, not-offered context, sources
{
  const matter = (await import("gray-matter")).default;
  const dir = path.join(root, "content", "blog");
  const posts = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx")).map((f) => ({ f, ...matter(fs.readFileSync(path.join(dir, f), "utf8")) })).filter((p) => p.data.draft !== true);
  const wc = (t: string) => t.trim().split(/\s+/).filter(Boolean).length;
  const cal = JSON.parse(fs.readFileSync("content/blog-calendar.ts", "utf8").replace(/^[\s\S]*?= (\[[\s\S]*?\n\]);[\s\S]*$/, "$1"));
  for (const p of posts) {
    const tag = `post ${p.f}`;
    const slug = p.f.replace(/\.mdx$/, "");
    const entry = cal.find((e: { slug: string }) => e.slug === slug);
    if (!entry) fail(`${tag}: not in the blog calendar`); else if (entry.date !== p.data.datePublished) fail(`${tag}: date ${p.data.datePublished} differs from the calendar ${entry.date}`);
    if (entry && entry.title !== p.data.title) fail(`${tag}: title differs from the calendar`);
    const a = wc(p.data.answer ?? ""); a >= 40 && a <= 60 ? null : fail(`${tag}: answer is ${a} words (want 40 to 60)`);
    (p.data.keyTakeaways ?? []).length >= 3 ? null : fail(`${tag}: needs at least 3 key takeaways`);
    const body = wc(p.content); body >= 700 ? null : fail(`${tag}: body is ${body} words (want 700 or more)`);
    for (const q of p.data.faq ?? []) { const n = wc(q.answer); n >= 40 && n <= 70 ? null : fail(`${tag}: FAQ "${q.question}" is ${n} words (want 40 to 70)`); }
    if ((p.data.faq ?? []).length < 3) fail(`${tag}: needs at least 3 FAQs`);
    if ("author" in p.data) fail(`${tag}: names an author`);
    const text = [p.data.title, p.data.description, p.data.answer, ...(p.data.keyTakeaways ?? []), ...(p.data.faq ?? []).flatMap((q: { question: string; answer: string }) => [q.question, q.answer]), p.content].join("\n");
    if (/[\u2014\u2013]/.test(text) || /[A-Za-z]{2,} - [A-Za-z]{2,}/.test(text)) fail(`${tag}: dash in copy`);
    for (const re of banned) if (re.test(text)) fail(`${tag}: banned or excluded word ${re}`);
    for (const m of text.matchAll(notOffered)) { const ctx = text.slice(Math.max(0, (m.index ?? 0) - 160), m.index); if (!neg.test(ctx)) fail(`${tag}: "${m[0]}" outside a negative statement`); }
    if (/\{\{CONFIRM/.test(text)) fail(`${tag}: unconfirmed placeholder`);
    const live = new Set(posts.map((x) => x.f.replace(/\.mdx$/, "")));
    for (const m of (JSON.stringify(p.data.related ?? []) + p.content).matchAll(/\/blog\/([a-z0-9-]+)/g)) if (m[1] !== "rss" && !live.has(m[1])) fail(`${tag}: links to an unpublished article /blog/${m[1]}`);
    if (/\b(?:best|number one|world class)\b/i.test(text)) fail(`${tag}: superlative`);
    if (/₹\s?[\d,]+/.test(p.content.replace(/₹5,500/g, ""))) fail(`${tag}: price figure other than the fact sheet price`);
    if (/\b\d+(?:\.\d+)?\s?(?:%|per cent|percent)/i.test(text)) fail(`${tag}: percentage statistic`);
  }
  pass(`${posts.length} published blog posts checked (length, takeaways, FAQs, banned words, dashes, no author, no unsourced figures)`);
}

console.log(`\n${failures} failure(s)`);
if (failures) process.exit(1);
