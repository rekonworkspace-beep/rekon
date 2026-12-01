import Image from "next/image";
import { instagramTiles } from "@/content/instagram";
import { home } from "@/content/pages/home";
import { site, isProd } from "@/content/site";
import { hasAsset } from "@/lib/assets";
import { AssetSlot } from "./AssetSlot";

export function InstagramStrip() {
  const tiles = instagramTiles.filter((t) => hasAsset(`instagram/${t.file}`) && t.alt.trim());
  const ready = tiles.length >= 4;
  if (!ready && isProd) return null; // hidden in production until four real images exist
  return (
    <section className="section s-sand" aria-labelledby="ig-title" style={{ paddingBlock: 88 }}>
      <div className="wrap">
        <div className="ig-head">
          <h2 id="ig-title" className="h2">{home.instagram.heading}</h2>
          <a href={site.instagram.url} rel="noopener" data-track="outbound_instagram_click">{home.instagram.linkLabel}</a>
        </div>
        <div className="ig-grid">
          {ready
            ? tiles.slice(0, 4).map((t) => (
                <a key={t.file} href={site.instagram.url} rel="noopener" data-track="outbound_instagram_click">
                  <Image src={`/instagram/${t.file}`} alt={t.alt} width={400} height={520} loading="lazy" />
                </a>
              ))
            : ["Member story", "Space tour", "Community moment", "A day at Rekon"].map((l, i) => (
                <AssetSlot key={l} kind="post" label={l} style={{ height: 260 }} className={`ig-${i}`} />
              ))}
        </div>
      </div>
    </section>
  );
}
