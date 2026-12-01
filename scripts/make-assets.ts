// Derives web assets from the supplied logo files in /brief/logos. Run by `npm run build`.
// The supplied full logo is white on transparent. A navy version is made by recolouring the same alpha
// mask to Rekon Navy (#081830). Nothing is traced. Replace with the vector master when Brandoscopy supplies it.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const src = (f: string) => path.join(root, "brief", "logos", f);
const out = (f: string) => path.join(root, "public", f);
const NAVY = { r: 8, g: 24, b: 48 };

async function trimmed(file: string) {
  const buf = await sharp(file).ensureAlpha().trim({ threshold: 1 }).toBuffer();
  return buf;
}

async function recolour(buf: Buffer, rgb: { r: number; g: number; b: number }) {
  const { width, height } = await sharp(buf).metadata();
  const alpha = await sharp(buf).extractChannel("alpha").toBuffer();
  return sharp({ create: { width: width!, height: height!, channels: 3, background: rgb } })
    .joinChannel(alpha)
    .png()
    .toBuffer();
}

async function main() {
  if (!fs.existsSync(src("rekon-logo-white-transparent.png"))) {
    console.warn("make-assets: /brief/logos is missing, skipping");
    return;
  }
  fs.mkdirSync(out("brand"), { recursive: true });
  fs.mkdirSync(out("og"), { recursive: true });

  // Full logo, white (transparent) and navy
  const white = await trimmed(src("rekon-logo-white-transparent.png"));
  const whiteSmall = await sharp(white).resize({ width: 640 }).png().toBuffer();
  fs.writeFileSync(out("brand/rekon-logo-white.png"), whiteSmall);
  const navy = await recolour(whiteSmall, NAVY);
  fs.writeFileSync(out("brand/rekon-logo-navy.png"), navy);
  const dim = await sharp(whiteSmall).metadata();
  fs.writeFileSync(out("brand/logo-dimensions.json"), JSON.stringify({ width: dim.width, height: dim.height }));

  // Icon on navy for schema, favicons and the manifest
  const iconOnNavy = src("rekon-icon-on-navy-1080.png");
  await sharp(iconOnNavy).resize(512, 512).png().toFile(out("brand/rekon-icon-navy.png"));
  await sharp(iconOnNavy).resize(192, 192).png().toFile(out("brand/icon-192.png"));
  await sharp(iconOnNavy).resize(32, 32).png().toFile(path.join(root, "app", "icon.png"));
  await sharp(iconOnNavy).resize(180, 180).png().toFile(path.join(root, "app", "apple-icon.png"));

  // Open Graph image: navy, reversed logo, tagline, one Marigold line
  const logoW = 360;
  const logo = await sharp(white).resize({ width: logoW }).png().toBuffer();
  const logoH = (await sharp(logo).metadata()).height!;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#081830"/>
    <polygon points="700,630 1200,341 1200,630" fill="#0F2543"/>
    <line x1="700" y1="630" x2="1200" y2="341" stroke="#F2A33A" stroke-width="4"/>
    <text x="72" y="330" font-family="Inter Display, Inter, Arial" font-weight="800" font-size="104" letter-spacing="-4" fill="#F6F1E9">One team.</text>
    <text x="72" y="436" font-family="Inter Display, Inter, Arial" font-weight="800" font-size="104" letter-spacing="-4" fill="#F6F1E9">One roof.</text>
    <text x="72" y="500" font-family="Inter, Arial" font-weight="500" font-size="24" letter-spacing="3" fill="#DCE7F3">MANAGED OFFICE SPACE · HSR LAYOUT, BENGALURU</text>
  </svg>`;
  await sharp(Buffer.from(svg))
    .composite([{ input: logo, left: 72, top: 64 }])
    .png()
    .toFile(out("og/rekon-og.png"));
  void logoH;
  // IndexNow key file at the site root, only when a key is configured
  const key = process.env.INDEXNOW_KEY;
  if (key && /^[a-zA-Z0-9-]{8,128}$/.test(key)) fs.writeFileSync(out(`${key}.txt`), key);
  console.log("make-assets: done");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
