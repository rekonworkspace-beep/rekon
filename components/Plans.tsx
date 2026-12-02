import { home } from "@/content/pages/home";
import { extProps } from "@/lib/links";
import { visiblePlans } from "@/content/plans";
import { Txt } from "./Txt";

export function Plans() {
  return (
    <section id="plans" className="section s-white" aria-labelledby="plans-title">
      <div className="wrap">
        <div className="sec"><span className="label">{home.plans.eyebrow}</span><i /></div>
        <h2 id="plans-title" className="h1" style={{ paddingBottom: 48 }}>{home.plans.heading}</h2>
        <div className="plans-grid">
          {visiblePlans().map((p) => (
            <article key={p.id} className={`plan cut ${p.variant}`}>
              <p className="label">{p.label}</p>
              <h3 className="h2">{p.name}</h3>
              <p>{p.blurb}</p>
              <p className="price">{p.price}</p>
              <p className="unit">{p.priceUnit}</p>
              {p.note && <p className="plan-note"><Txt>{p.note}</Txt></p>}
              <a
                className={`btn ${p.cta.style === "outline" ? "btn-line" : ""}`}
                href={p.cta.href}
                {...extProps(p.cta.href)}
                data-track={p.cta.track}
                data-location={`plan_${p.id}`}
              >
                {p.cta.label}
              </a>
            </article>
          ))}
        </div>
        <div className="trial s-mist">
          <div>
            <p className="label">{home.plans.trial.eyebrow}</p>
            <p className="h2" style={{ paddingTop: 8 }}>{home.plans.trial.heading}</p>
          </div>
          <a className="btn btn-navy" href="#contact" data-track="team_trial_click" data-location="plans_banner">{home.plans.trial.cta}</a>
        </div>
      </div>
    </section>
  );
}
