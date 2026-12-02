import { preload } from "react-dom";
import { home } from "@/content/pages/home";
import { site } from "@/content/site";
import { hasAsset } from "@/lib/assets";
import { AssetSlot } from "./AssetSlot";
import { HeroVideo } from "./HeroVideo";
import { Roofline } from "./Roofline";

export function Hero() {
  const hasVideo = hasAsset("media/hero-poster.jpg") && hasAsset("media/hero.mp4");
  if (hasVideo) preload("/media/hero-poster.jpg", { as: "image", fetchPriority: "high" });
  return (
    <section className="hero s-sand" aria-labelledby="hero-title" id="top">
      <div className="wrap">
        <div className="hero-copy">
          <p className="label enter">{home.eyebrow}</p>
          <h1 id="hero-title" className="display enter d1">{home.h1}</h1>
          <p className="rekon-tag enter d1">{home.tag}</p>
          <p className="lead enter d2">{home.lead}</p>
          <div className="hero-actions enter d2">
            <a className="btn btn-navy" href={home.heroCta.href} data-track="tour_cta_click" data-location="hero">{home.heroCta.label}</a>
            <a className="text-link" href={home.heroLink.href}>{home.heroLink.label}</a>
          </div>
        </div>
        <div className="hero-media">
          <div className="hero-panel">
            <Roofline className="hero-roof" offsets={[40, 90, 140]} viewBox="0 0 560 300" preserve="xMidYMin slice" />
            {hasVideo ? (
              <HeroVideo
                poster="/media/hero-poster.jpg"
                webm={hasAsset("media/hero.webm") ? "/media/hero.webm" : undefined}
                mp4="/media/hero.mp4"
                captions={hasAsset("media/hero-captions.vtt") ? "/media/hero-captions.vtt" : undefined}
                autoplay={site.autoplayHero}
                label={home.heroImageAlt}
              />
            ) : (
              <AssetSlot kind="video" label="Hero video, 15 to 30 seconds, with poster and captions" />
            )}
          </div>
          <svg className="hero-line" aria-hidden="true" viewBox="0 0 560 323" preserveAspectRatio="none">
            <line x1="0" y1="321" x2="560" y2="2" stroke="#F2A33A" strokeWidth="4" />
          </svg>
        </div>
      </div>
    </section>
  );
}
