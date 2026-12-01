import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Contact } from "@/components/Contact";
import { FaqSection } from "@/components/FaqSection";
import { FindUs } from "@/components/FindUs";
import { JsonLd } from "@/components/JsonLd";
import { Txt } from "@/components/Txt";
import { faqFor } from "@/content/faq";
import { hsr } from "@/content/pages/hsr";
import { formatDateLong, site } from "@/content/site";
import { pageGraph } from "@/lib/schema";
import { buildMetadata, pages } from "@/lib/seo";

export const metadata = buildMetadata("office-space-hsr-layout");

export default function HsrPage() {
  const key = "office-space-hsr-layout" as const;
  const items = faqFor(key);
  return (
    <>
      <JsonLd data={pageGraph(key, { faq: items, trail: true })} />
      <article className="s-sand">
        <div className="wrap page-head stack">
          <Breadcrumbs trail={[{ name: pages[key].label }]} />
          <h1 className="h1" style={{ maxWidth: 900 }}>{hsr.h1}</h1>
          <div className="answer-box measure"><p className="lead"><Txt>{hsr.answer}</Txt></p></div>
          <p className="meta-line">Last reviewed: {formatDateLong(site.reviewed.landing)}</p>
          <div className="hero-actions">
            <a className="btn btn-navy" href="#contact" data-track="tour_cta_click" data-location="landing_hero">Book a tour</a>
            <a className="text-link" href="/#plans">See plans</a>
            <a className="text-link" href="/#faq">Read the FAQ</a>
          </div>
        </div>

        <section className="section" aria-labelledby="glance-title" style={{ paddingBlock: 48 }}>
          <div className="wrap">
            <h2 id="glance-title" className="h1">{hsr.glanceHeading}</h2>
            <table className="glance">
              <caption className="sr-only">{hsr.glanceHeading}</caption>
              <tbody>
                {hsr.glance.map((r) => (
                  <tr key={r.th}>
                    <th scope="row">{r.th}</th>
                    <td><Txt>{r.td}</Txt></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {hsr.sections.map((s) => (
          <section key={s.id} id={s.id} className="section prose" style={{ paddingBlock: 40 }} aria-labelledby={`${s.id}-h`}>
            <div className="wrap">
              <div className="measure">
              <h2 id={`${s.id}-h`} className="h1">{s.h2}</h2>
              <p className="lead" style={{ paddingTop: 16 }}><Txt>{s.answer}</Txt></p>
              {s.more.map((m) => <p key={m}><Txt>{m}</Txt></p>)}
              </div>
            </div>
          </section>
        ))}

        <section className="section" style={{ paddingBlock: 40 }} aria-labelledby="next-title">
          <div className="wrap">
            <div className="cta-band s-mist">
              <div>
                <h2 id="next-title" className="h2">{hsr.nextHeading}</h2>
                <p>{hsr.nextBody}</p>
              </div>
              <div className="hero-actions">
                <a className="btn btn-navy" href="#contact" data-track="tour_cta_click" data-location="landing_band">Book a tour</a>
                <a className="text-link" href="/pricing">See pricing</a>
              </div>
            </div>
          </div>
        </section>
      </article>
      <FaqSection items={items} heading="Questions about office space in HSR Layout" reviewed={site.reviewed.landing} />
      <Contact />
      <FindUs />
    </>
  );
}
