import { Txt } from "@/components/Txt";
import { home } from "@/content/pages/home";
import { ProofBand } from "./ProofBand";

const icons: Record<string, React.ReactNode> = {
  wifi: (<><path d="M2 9a15 15 0 0 1 20 0" /><path d="M5.5 12.5a10 10 0 0 1 13 0" /><path d="M9 16a5 5 0 0 1 6 0" /><circle cx="12" cy="19.5" r="1.2" fill="#F2A33A" stroke="none" /></>),
  rooms: (<><path d="M3 9h18" /><path d="M6 9v10" /><path d="M18 9v10" /><path d="M5 5h14" /><circle cx="12" cy="14" r="1.2" fill="#F2A33A" stroke="none" /></>),
  team: (<><circle cx="9" cy="8" r="3" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /><circle cx="17" cy="9" r="2.2" /><circle cx="18" cy="14.5" r="1.1" fill="#F2A33A" stroke="none" /></>),
  calendar: (<><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18" /><path d="M8 3v4" /><path d="M16 3v4" /><circle cx="12" cy="15" r="1.2" fill="#F2A33A" stroke="none" /></>),
  design: (<><path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z" /><path d="M14 7l3 3" /><circle cx="19" cy="19" r="1.2" fill="#F2A33A" stroke="none" /></>),
  pin: (<><path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z" /><circle cx="12" cy="10" r="1.4" fill="#F2A33A" stroke="none" /></>),
};

export function Why() {
  return (
    <>
      <ProofBand />
      <section id="why" className="section s-sand" aria-labelledby="why-title">
        <div className="wrap">
          <p className="label">{home.why.eyebrow}</p>
          <h2 id="why-title" className="h1" style={{ maxWidth: 900, padding: "8px 0 48px" }}>{home.why.heading}</h2>
          <ul className="feat-grid">
            {home.why.items.map((i) => (
              <li key={i.title} className="feat">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#081830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[i.icon]}</svg>
                <h3 className="feat-title">{i.title}</h3>
                <p><Txt>{i.body}</Txt></p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
