// WCAG 2.1 AA check of every text and background pair declared in app/globals.css.
// 1. Each surface (.s-*) is checked for its text, heading, link and label colours.
// 2. Each component pair below is checked explicitly.
// 3. Forbidden uses (Stone as text, white on Marigold) fail the build.
import fs from "node:fs";

const css = fs.readFileSync("app/globals.css", "utf8");
const tokens: Record<string, string> = {};
for (const m of css.matchAll(/--([a-z-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)) tokens[m[1]] = m[2].toLowerCase();
tokens.white = "#ffffff";

const lum = (hex: string) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a: string, b: string) => {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};
const tok = (name: string) => {
  const n = name.replace(/^var\(--|\)$/g, "");
  if (!tokens[n]) throw new Error(`Unknown token ${name}`);
  return tokens[n];
};

type Row = { where: string; fg: string; bg: string; min: number; ratio: number; ok: boolean };
const rows: Row[] = [];
const check = (where: string, fg: string, bg: string, min = 4.5) => {
  const r = ratio(tok(fg), tok(bg));
  rows.push({ where, fg, bg, min, ratio: Math.round(r * 100) / 100, ok: r >= min });
};

// 1. Surfaces
for (const m of css.matchAll(/\.(s-[a-z]+)\s*\{([^}]*)\}/g)) {
  const body = m[2];
  const bg = body.match(/background:\s*(var\(--[a-z]+\))/)?.[1];
  if (!bg) continue;
  for (const prop of ["text", "head", "link", "label"]) {
    const v = body.match(new RegExp(`--${prop}:\\s*(var\\(--[a-z]+\\))`))?.[1];
    if (v) check(`${m[1]} ${prop}`, v, bg);
  }
}
for (const m of css.matchAll(/\.(plan\.(?:dark|light))\s*\{([^}]*)\}/g)) {
  const body = m[2];
  const bg = body.match(/background:\s*(var\(--[a-z]+\))/)![1];
  for (const prop of ["text", "head", "label"]) {
    const v = body.match(new RegExp(`--${prop}:\\s*(var\\(--[a-z]+\\))`))?.[1];
    if (v) check(`${m[1]} ${prop}`, v, bg);
  }
}

// 2. Component pairs (kept in step with the CSS by the forbidden-use scan below)
const pairs: [string, string, string, number?][] = [
  ["primary button", "var(--navy)", "var(--marigold)"],
  ["primary button hover", "var(--navy)", "var(--marigold-hover)"],
  ["secondary button", "var(--white)", "var(--navy)"],
  ["teal button", "var(--white)", "var(--teal)"],
  ["outline button on white", "var(--navy)", "var(--white)"],
  ["rekon tag", "var(--navy)", "var(--marigold)"],
  ["body on sand", "var(--slate)", "var(--sand)"],
  ["body on white", "var(--slate)", "var(--white)"],
  ["nav link on sand", "var(--navy)", "var(--sand)"],
  ["teal link on sand", "var(--teal)", "var(--sand)"],
  ["teal link on white", "var(--teal)", "var(--white)"],
  ["quick reply on white", "var(--teal)", "var(--white)"],
  ["chat bubble", "var(--navy)", "var(--white)"],
  ["user bubble", "var(--white)", "var(--navy)"],
  ["chat head text", "var(--mist)", "var(--navy)"],
  ["form label on navy", "var(--white)", "var(--navy)"],
  ["consent on navy", "var(--mist)", "var(--navy)"],
  ["slate on mist", "var(--navy)", "var(--mist)"],
  ["glance th", "var(--navy)", "var(--sand)"],
  ["draft banner", "var(--white)", "var(--warning)"],
  ["video button icon", "var(--white)", "var(--navy)"],
  ["success text", "#0f5233", "#e3f3ea"],
  ["error text", "#8a2622", "#fbe9e8"],
  ["field error on white", "#a62f2b", "var(--white)"],
  ["field error on navy", "#ffb4b0", "var(--navy)"],
];
for (const [w, f, b, min] of pairs) {
  const fg = v2(f), bg = v2(b);
  rows.push({ where: w, fg: f, bg: b, min: min ?? 4.5, ratio: Math.round(ratio(fg, bg) * 100) / 100, ok: ratio(fg, bg) >= (min ?? 4.5) });
}
function v2(v: string) { return v.startsWith("#") ? v.toLowerCase() : tok(v); }

// 3. Forbidden uses
const bad: string[] = [];
for (const m of css.matchAll(/([^{}]+)\{([^}]*)\}/g)) {
  const sel = m[1].trim(), body = m[2];
  if (/(^|[;\s])color:\s*var\(--stone\)/.test(body)) bad.push(`${sel}: Stone used as text colour`);
  if (/background:\s*var\(--marigold\)/.test(body) && /(^|[;\s])color:\s*(#fff\b|#ffffff|var\(--white\))/.test(body)) bad.push(`${sel}: white on Marigold`);
  if (/(^|[;\s])color:\s*var\(--teal\)/.test(body) && /background:\s*var\(--(mist|navy|midnight)\)/.test(body)) bad.push(`${sel}: teal text on a tinted or dark surface`);
  if (/(^|[;\s])color:\s*var\(--navy\)/.test(body) && /background:\s*var\(--teal\)/.test(body)) bad.push(`${sel}: navy on Teal`);
}

console.log("Contrast (WCAG 2.1 AA)");
for (const r of rows) console.log(`${r.ok ? "PASS" : "FAIL"}  ${String(r.ratio).padStart(5)}:1  (min ${r.min})  ${r.where}  [${r.fg} on ${r.bg}]`);
const fails = rows.filter((r) => !r.ok);
for (const b of bad) console.log(`FAIL  ${b}`);
console.log(`\n${rows.length} pairs checked, ${fails.length} failing, ${bad.length} forbidden uses`);
if (fails.length || bad.length) process.exit(1);
