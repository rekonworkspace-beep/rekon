import { plainText } from "@/content/confirm";
import type { FaqItem } from "@/content/faq";
import { whatsappLink, whatsappMessages } from "@/content/facts";
import { formatDateLong } from "@/content/site";
import { Txt } from "./Txt";

type Props = {
  items: FaqItem[];
  id?: string;
  label?: string;
  heading: string;
  reviewed?: string;
  headingId?: string;
  level?: 2;
};

/** Native details and summary: every answer is in the HTML at load, no JavaScript. */
export function FaqSection({ items, id = "faq", label = "Questions", heading, reviewed, headingId = `${id}-title` }: Props) {
  return (
    <section id={id} className="faq s-sand" aria-labelledby={headingId}>
      <div className="wrap">
        <div className="faq-col">
          <p className="label">{label}</p>
          <h2 id={headingId} className="h1" style={{ paddingTop: 8 }}>{heading}</h2>
          <div className="faq-list">
            {items.map((f, i) => (
              <details key={f.slug} id={f.slug} open={i === 0 ? true : undefined}>
                <summary>
                  <h3>{f.question}</h3>
                </summary>
                <div className="answer">
                  <p data-faq-answer={f.slug}><Txt>{f.answer}</Txt></p>
                </div>
              </details>
            ))}
          </div>
          <div className="faq-meta">
            {reviewed && <p className="caption">Last reviewed: {formatDateLong(reviewed)}</p>}
            <p>
              Still have a question?{" "}
              <a href={whatsappLink(whatsappMessages.faq)} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-location="faq">Message us on WhatsApp.</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export const faqPlain = (f: FaqItem) => plainText(f.answer);
