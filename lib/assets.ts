import fs from "node:fs";
import path from "node:path";

/** True when a file exists under /public at build time. Drives AssetSlot and sections that need real media. */
export const hasAsset = (p: string) => fs.existsSync(path.join(process.cwd(), "public", p.replace(/^\//, "")));

export function listAssets(dir: string, exts = /\.(jpe?g|png|webp|avif)$/i): string[] {
  const full = path.join(process.cwd(), "public", dir);
  return fs.existsSync(full) ? fs.readdirSync(full).filter((f) => exts.test(f)).sort() : [];
}
