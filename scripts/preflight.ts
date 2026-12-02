// Fails a production release while unfinished client facts or placeholders remain.
// Scans content, config and (when present) the built HTML for:
//   {{CONFIRM:   and the strings TODO, [000], [00], lorem, PHOTO, POST, REEL, MAP, QR
// In development and preview it prints a checklist and exits 0.
import fs from "node:fs";
import path from "node:path";

const prod = process.env.SITE_ENV === "production";
const root = process.cwd();

const PATTERNS: { name: string; re: RegExp }[] = [
  { name: "{{CONFIRM:", re: /\{\{CONFIRM:([^}|]+)/g },
  { name: "TODO", re: /\bTODO\b/g },
  { name: "[000]", re: /\[000\]/g },
  { name: "[00]", re: /\[00\]/g },
  { name: "lorem", re: /lorem/gi },
  { name: "PHOTO", re: /\bPHOTO\b/g },
  { name: "POST", re: /\bPOST\b/g },
  { name: "REEL", re: /\bREEL\b/g },
  { name: "MAP", re: /\bMAP\b/g },
  { name: "QR", re: /\bQR\b/g },
  { name: "QUOTE", re: /\bQUOTE\b/g },
];

function walk(dir: string, exts: RegExp, out: string[] = []): string[] {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, exts, out);
    else if (exts.test(e.name)) out.push(p);
  }
  return out;
}

type Hit = { file: string; line: number; token: string; detail: string };
const hits: Hit[] = [];

function scan(file: string, text: string) {
  const lines = text.split("\n");
  lines.forEach((ln, i) => {
    for (const { name, re } of PATTERNS) {
      re.lastIndex = 0;
      for (const m of ln.matchAll(re)) hits.push({ file: path.relative(root, file), line: i + 1, token: name, detail: m[1]?.trim() ?? "" });
    }
  });
}

// Source: content and config. Draft blog posts are excluded because they never ship.
for (const f of [
  ...walk(path.join(root, "content"), /\.(ts|tsx|json|mdx?)$/),
  path.join(root, "next.config.ts"),
]) {
  if (!fs.existsSync(f) || f.endsWith(`${path.sep}confirm.ts`)) continue;
  const text = fs.readFileSync(f, "utf8");
  if (f.includes(`${path.sep}blog${path.sep}`) && /^draft:\s*true/m.test(text)) continue;
  scan(f, text);
}

// Data walk: content modules hold raw {{CONFIRM:...}} tokens in every environment (they are resolved only
// at render time), so this lists open items in preview as well as production.
async function walkData() {
  const mods = ["facts", "faq", "plans", "locations", "pages/home", "pages/hsr", "pages/pricing", "pages/privacy"];
  const seen = new Set<string>();
  const visit = (v: unknown, where: string) => {
    if (typeof v === "string") {
      for (const m of v.matchAll(/\{\{CONFIRM:([^}|]+)/g)) {
        const key = `${where}|${m[1].trim()}`;
        if (!seen.has(key)) { seen.add(key); hits.push({ file: where, line: 0, token: "{{CONFIRM:", detail: m[1].trim() }); }
      }
    } else if (Array.isArray(v)) v.forEach((x, i) => visit(x, `${where}[${i}]`));
    else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) visit(x, `${where}.${k}`);
  };
  for (const m of mods) {
    const mod = await import(path.join(root, "content", `${m}.ts`));
    for (const [name, val] of Object.entries(mod)) if (typeof val !== "function") visit(val, `content/${m}.ts:${name}`);
  }
}
await walkData();

// Built HTML (visible text and attributes, not scripts)
const built = path.join(root, ".next", "server", "app");
const htmlFiles = walk(built, /\.html$/).filter((f) => !/_global-error|_not-found/.test(f));
for (const f of htmlFiles) scan(f, fs.readFileSync(f, "utf8").replace(/<script[^>]*>[\s\S]*?<\/script>/g, (m) => (/^<script type="application\/ld\+json"/.test(m) ? m : "")));

// Built text files
for (const f of ["llms.txt.body", "llms-full.txt.body", "robots.txt.body", "sitemap.xml.body"]) {
  const p = path.join(built, f);
  if (fs.existsSync(p) && fs.statSync(p).isFile()) scan(p, fs.readFileSync(p, "utf8"));
}

// Env facts that must exist for a production release
const envMissing = prod
  ? ["NEXT_PUBLIC_WHATSAPP_NUMBER", "NEXT_PUBLIC_COMPANY_EMAIL", "NEXT_PUBLIC_BUSINESS_PHONE", "LEAD_WEBHOOK_URL"].filter((k) => !process.env[k])
  : [];

const byLabel = new Map<string, Hit[]>();
for (const h of hits) {
  const key = h.token === "{{CONFIRM:" ? `CONFIRM: ${h.detail}` : h.token;
  byLabel.set(key, [...(byLabel.get(key) ?? []), h]);
}

console.log(`Preflight (${prod ? "PRODUCTION" : "preview/development"})`);
console.log(`Scanned ${htmlFiles.length} built page(s) and the content folder.\n`);
if (!byLabel.size && !envMissing.length) console.log("Clean: nothing unfinished found.");
for (const [label, hs] of byLabel) {
  const files = Array.from(new Set(hs.map((h) => h.file.replace(/\.ts:.*$/, ".ts"))));
  console.log(`${prod ? "BLOCK" : "TODO "}  ${label}  (${hs.length} place${hs.length === 1 ? "" : "s"}: ${files.slice(0, 4).join(", ")}${files.length > 4 ? ", ..." : ""})`);
}
for (const k of envMissing) console.log(`BLOCK  missing environment variable ${k}`);

if (prod && (byLabel.size || envMissing.length)) {
  console.error(`\nPreflight failed: ${byLabel.size + envMissing.length} open item(s). Production release blocked.`);
  process.exit(1);
}
if (!prod && byLabel.size) console.log(`\n${byLabel.size} open item(s). These block a production build (SITE_ENV=production).`);
