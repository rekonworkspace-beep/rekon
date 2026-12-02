import Image from "next/image";
import { facts } from "@/content/facts";
import { locations, mainLocation } from "@/content/locations";
import { home } from "@/content/pages/home";
import { hasAsset } from "@/lib/assets";
import { AssetSlot } from "./AssetSlot";
import { Txt } from "./Txt";

const MAP_IMAGE = "media/map-hsr-layout-outer-ring-road.png";

/** Renders locations[0] today. `locations` is an array so a slider can be added without a rewrite. */
export function FindUs() {
  const loc = mainLocation();
  const multiple = locations.length > 1;
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Rekon Work Space, ${loc.address}`)}`;
  return (
    <section id="find-us" className="find s-sand" aria-labelledby="find-title">
      <div className="wrap">
        {loc.mapsEmbedUrl ? (
          <iframe className="map-frame" title={`Map of ${loc.name}`} src={loc.mapsEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        ) : hasAsset(MAP_IMAGE) ? (
          <a className="map-img" href={mapsLink} target="_blank" rel="noopener noreferrer" aria-label="Open Rekon Workspace in Google Maps">
            <Image src={`/${MAP_IMAGE}`} alt="Map of the Outer Ring Road in HSR Layout with the Rekon Workspace pin between 12th Main Road and 14th Main Road" width={834} height={569} sizes="(min-width: 960px) 620px, 100vw" quality={90} />
          </a>
        ) : (
          <AssetSlot kind="map" label="HSR Layout map with the Rekon pin" className="map-frame" />
        )}
        <div className="find-copy">
          <p className="label">{home.find.eyebrow}</p>
          <h2 id="find-title" className="h1">{home.find.heading}</h2>
          <address className="addr"><Txt>{loc.address}</Txt></address>
          <a href={mapsLink} target="_blank" rel="noopener noreferrer">{home.find.note}</a>
          {multiple && <p className="caption">More locations are listed below.</p>}
        </div>
      </div>
    </section>
  );
}
