import { founderTestimonial } from "@/content/testimonials";
import { isProd } from "@/content/site";
import { AssetSlot } from "./AssetSlot";
import { Roofline } from "./Roofline";

/** Navy testimonial band. Hidden in production until a real, consented quote exists. */
export function ProofBand() {
  const t = founderTestimonial;
  const ready = !!t && t.consent && t.quote.trim().length > 0;
  if (!ready && isProd) return null;
  return (
    <section className="proof s-navy" aria-label="What a client says">
      <Roofline className="proof-roof" offsets={[20, 76, 132]} viewBox="0 0 1440 285" preserve="xMidYMid slice" />
      <svg className="proof-line" aria-hidden="true" focusable="false">
        <svg x="100%" y="0" overflow="visible">
          <line x1="0" y1="0" x2="-3000" y2="1732.05" stroke="#F2A33A" strokeWidth="4" />
        </svg>
      </svg>
      <div className="wrap">
        {ready ? (
          <figure className="proof-fig">
            <blockquote className="quote">{t!.quote}</blockquote>
            <figcaption className="proof-cap">{[t!.name, t!.role, t!.company].filter(Boolean).join(", ")}</figcaption>
          </figure>
        ) : (
          <AssetSlot kind="quote" label="Vedantu founder testimonial, 25 words at most, with written consent" />
        )}
      </div>
    </section>
  );
}
