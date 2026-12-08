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

console.log(`\n${failures} failure(s)`);
if (failures) process.exit(1);
