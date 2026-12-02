import type { Metadata } from "next";
import { whatsappLink, whatsappMessages } from "@/content/facts";

export const metadata: Metadata = { title: "Page not found | Rekon Workspace", robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <section className="s-sand section">
      <div className="wrap stack measure">
        <p className="label">Page not found</p>
        <h1 className="h1">We could not find that page.</h1>
        <p className="lead">It may have moved. These are the places most people are looking for.</p>
        <div className="hero-actions">
          <a className="btn btn-navy" href="/#plans">See plans</a>
          <a className="text-link" href="/#faq">Read the FAQ</a>
          <a className="text-link" href={whatsappLink(whatsappMessages.generic)} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-location="not_found">Message us on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
