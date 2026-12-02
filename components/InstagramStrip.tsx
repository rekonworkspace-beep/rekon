import Image from "next/image";
import { instagramTiles } from "@/content/instagram";
import { home } from "@/content/pages/home";
import { isProd } from "@/content/site";
import { hasAsset } from "@/lib/assets";
import { AssetSlot } from "./AssetSlot";

/** "A peek inside". Photos keep their own proportions (1080 by 1350). Hidden in production until four exist. */
export function InstagramStrip() {
  const tiles = instagramTiles.filter((t) => hasAsset(`instagram/${t.file}`) && t.alt.trim());
  const ready = tiles.length >= 4;
  if (!ready && isProd) return null;
  return (
    <section className="section s-sand" aria-labelledby="ig-title" style={{ paddingBlock: 88 }}>
      <div className="wrap">
        <div className="ig-head">
          <h2 id="ig-title" className="h2">{home.instagram.heading}</h2>
        </div>
        <div className="ig-grid">
          {ready
            ? tiles.slice(0, 4).map((t) => (
                <Image key={t.file} src={`/instagram/${t.file}`} alt={t.alt} width={1080} height={1350} quality={90}
                  sizes="(min-width: 1200px) 290px, (min-width: 600px) 45vw, 100vw" loading="lazy" />
              ))
            : ["Member story", "Space tour", "Community moment", "A day at Rekon"].map((l, i) => (
                <AssetSlot key={l} kind="post" label={l} style={{ height: 260 }} className={`ig-${i}`} />
              ))}
        </div>
      </div>
    </section>
  );
}
