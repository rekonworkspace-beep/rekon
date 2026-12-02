import Image from "next/image";
import { facts, whatsappLink, whatsappMessages } from "@/content/facts";
import { home } from "@/content/pages/home";
import { consentVersion } from "@/content/pages/privacy";
import { seatBands } from "@/content/site";
import { hasAsset } from "@/lib/assets";
import { AssetSlot } from "./AssetSlot";
import { ChatAssistant } from "./ChatAssistant";
import { LeadForm } from "./LeadForm";
import { Txt } from "./Txt";

export function Contact() {
  const c = home.contact;
  const bands = seatBands();
  const waBase = `https://wa.me/${facts.whatsapp.digits ?? ""}?text=`;
  return (
    <section id="contact" className="section s-mist" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="sec"><span className="label">{c.eyebrow}</span><i /></div>
        <h2 id="contact-title" className="h1" style={{ maxWidth: 760 }}>{c.heading}</h2>
        <p className="lead" style={{ maxWidth: 620, padding: "20px 0 48px" }}>{c.intro}</p>
        <div className="contact-grid">
          <ChatAssistant
            seatOptions={bands.map((b) => ({ label: b.short, value: b.label }))}
            consentLine={home.finder.consent + " Is that all right?"}
            consentVersion={consentVersion}
            waBase={waBase}
            waTemplate={whatsappMessages.forTeam("{size}")}
            title={c.chat.title}
            subtitle={c.chat.subtitle}
          />

          <div className="card-white">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#081830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 20l1.4-4.2A8 8 0 1 1 8.3 18.7z" /><circle cx="12" cy="12" r="1.3" fill="#F2A33A" stroke="none" />
            </svg>
            <h3 className="h2">{c.wa.title}</h3>
            <p>{c.wa.body}</p>
            <p className="wa-number"><Txt>{facts.whatsapp.display}</Txt></p>
            <a className="btn btn-teal" style={{ alignSelf: "flex-start" }} href={whatsappLink(whatsappMessages.card)} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-location="contact_card">{c.wa.button}</a>
            <div className="qr-row">
              {hasAsset("media/whatsapp-qr.png") ? (
                <Image src="/media/whatsapp-qr.png" alt="QR code that opens a WhatsApp chat with Rekon Workspace" width={120} height={120} />
              ) : (
                <AssetSlot kind="qr" label="WhatsApp Business QR" style={{ width: 120, height: 120, padding: 8, flex: "0 0 120px" }} />
              )}
              <p className="caption">{c.wa.qrNote}</p>
            </div>
          </div>

          <div className="card-white">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#081830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 8l9 6 9-6" /><circle cx="18" cy="16" r="1.3" fill="#F2A33A" stroke="none" />
            </svg>
            <h3 className="h2">{c.callback.title}</h3>
            <LeadForm
              source="callback"
              fields={["name", "whatsapp", "teamSizeText", "message"]}
              button={c.callback.button}
              consent={home.finder.consent}
              consentVersion={consentVersion}
              seatOptions={bands}
              event="callback_submit"
              waFallback={whatsappLink(whatsappMessages.generic)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
