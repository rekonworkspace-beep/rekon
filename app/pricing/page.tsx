import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { Txt } from "@/components/Txt";
import { faqFor } from "@/content/faq";
import { whatsappLink, whatsappMessages } from "@/content/facts";
import { pricing } from "@/content/pages/pricing";
import { consentVersion } from "@/content/pages/privacy";
import { formatDateLong, seatBands, site } from "@/content/site";
import { pageGraph } from "@/lib/schema";
import { buildMetadata, pages } from "@/lib/seo";

export const metadata = buildMetadata("pricing");

export default function PricingPage() {
  const items = faqFor("pricing");
  return (
    <>
      <JsonLd data={pageGraph("pricing", { faq: items, trail: true, offer: true })} />
      <article className="s-sand">
        <div className="wrap page-head stack">
          <Breadcrumbs trail={[{ name: pages.pricing.label }]} />
          <h1 className="h1" style={{ maxWidth: 900 }}>{pricing.h1}</h1>
          <div className="answer-box measure"><p className="lead"><Txt>{pricing.answer}</Txt></p></div>
          <p className="meta-line">Last reviewed: {formatDateLong(site.reviewed.pricing)}</p>
          <div className="hero-actions">
            <a className="btn btn-navy" href="#quote" data-track="tour_cta_click" data-location="pricing_hero">Book a tour</a>
            <a className="text-link" href="/#plans">See plans</a>
            <a className="text-link" href="/#faq">Read the FAQ</a>
          </div>
        </div>

        <section className="section prose" style={{ paddingBlock: 40 }} aria-labelledby="inc-h">
          <div className="wrap"><div className="measure">
            <h2 id="inc-h" className="h1">{pricing.included.h2}</h2>
            <p className="lead" style={{ paddingTop: 16 }}>{pricing.included.answer}</p>
            <ul>{pricing.included.list.map((i) => <li key={i}>{i}</li>)}</ul>
            <p><Txt>{pricing.included.confirm}</Txt></p>
          </div></div>
        </section>

        <section className="section prose" style={{ paddingBlock: 40 }} aria-labelledby="not-h">
          <div className="wrap"><div className="measure">
            <h2 id="not-h" className="h1">{pricing.notOffered.h2}</h2>
            <p className="lead" style={{ paddingTop: 16 }}>{pricing.notOffered.answer}</p>
          </div></div>
        </section>

        <section className="section prose" style={{ paddingBlock: 40 }} aria-labelledby="quote-h">
          <div className="wrap"><div className="measure">
            <h2 id="quote-h" className="h1">{pricing.quote.h2}</h2>
            <p className="lead" style={{ paddingTop: 16 }}>{pricing.quote.answer}</p>
            <ol>{pricing.quote.steps.map((s) => <li key={s}>{s}</li>)}</ol>
          </div></div>
        </section>
      </article>

      <FaqSection items={items} heading="Questions about pricing" reviewed={site.reviewed.pricing} />

      <section id="quote" className="section s-mist" aria-labelledby="form-h">
        <div className="wrap">
          <h2 id="form-h" className="h1">{pricing.form.h2}</h2>
          <p className="lead" style={{ padding: "16px 0 32px", maxWidth: 560 }}>{pricing.form.intro}</p>
          <LeadForm
            source="pricing_page"
            fields={["name", "whatsapp", "teamSizeSelect", "tourDate", "message"]}
            button={pricing.form.button}
            consent={pricing.form.consent}
            consentVersion={consentVersion}
            seatOptions={seatBands()}
            event="pricing_submit"
            waFallback={whatsappLink(whatsappMessages.generic)}
          />
          <p style={{ paddingTop: 24 }}>
            {pricing.nextHeading} <a href={whatsappLink(whatsappMessages.card)} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-location="pricing">Message us on WhatsApp</a>.
          </p>
        </div>
      </section>
    </>
  );
}
