import { confirm } from "@/content/confirm";
import { facts } from "@/content/facts";
import { mainLocation, locations } from "@/content/locations";
import { home } from "@/content/pages/home";
import { isProd } from "@/content/site";
import { AssetSlot } from "./AssetSlot";
import { Txt } from "./Txt";

/** Renders locations[0] today. `locations` is an array so a slider can be added without a rewrite. */
export function FindUs() {
  const loc = mainLocation();
  const parking = process.env.NEXT_PUBLIC_PARKING_TEXT;
  const multiple = locations.length > 1;
  return (
    <section id="find-us" className="find section s-sand" aria-labelledby="find-title" style={{ paddingBlock: 80 }}>
      <div className="wrap">
        {loc.mapsEmbedUrl ? (
          <iframe className="map-frame" title={`Map of ${loc.name}`} src={loc.mapsEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        ) : (
          <AssetSlot kind="map" label="HSR Layout map with the Rekon pin" className="map-frame" />
        )}
        <div className="find-copy">
          <p className="label">{home.find.eyebrow}</p>
          <h2 id="find-title" className="h1">{home.find.heading}</h2>
          <address className="addr"><Txt>{loc.address}</Txt></address>
          {parking ? <p>{parking}</p> : !isProd ? <p><Txt>{confirm("parking and travel times")}</Txt></p> : null}
          {facts.gbpUrl && <a href={facts.gbpUrl} rel="noopener">{home.find.note}</a>}
          {multiple && <p className="caption">More locations are listed below.</p>}
        </div>
      </div>
    </section>
  );
}
