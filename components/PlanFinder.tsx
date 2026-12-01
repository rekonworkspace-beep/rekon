import { whatsappLink, whatsappMessages } from "@/content/facts";
import { home } from "@/content/pages/home";
import { consentVersion } from "@/content/pages/privacy";
import { seatBands } from "@/content/site";
import { LeadForm } from "./LeadForm";

export function PlanFinder() {
  return (
    <section className="finder s-navy" aria-labelledby="finder-title">
      <div className="wrap finder-grid">
        <div className="finder-head">
          <p className="label">{home.finder.eyebrow}</p>
          <h2 id="finder-title" className="h2">{home.finder.heading}</h2>
        </div>
        <LeadForm
          source="plan_finder"
          variant="finder"
          fields={["teamSizeSelect", "tourDate", "whatsapp"]}
          button="Book a tour"
          consent={home.finder.consent}
          consentVersion={consentVersion}
          seatOptions={seatBands()}
          event="plan_finder_submit"
          waFallback={whatsappLink(whatsappMessages.generic)}
        />
      </div>
    </section>
  );
}
