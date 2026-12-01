import { home } from "@/content/pages/home";

export function Why() {
  return (
    <section id="why" className="section s-sand" aria-labelledby="why-title">
      <div className="wrap">
        <div className="sec"><span className="label">{home.why.eyebrow}</span><i /></div>
        <h2 id="why-title" className="h1" style={{ maxWidth: 760, paddingBottom: 56 }}>{home.why.heading}</h2>
        <div className="why-grid">
          {home.why.items.map((i) => (
            <div key={i.title} className="why-item">
              <h3 className="h1">{i.title}</h3>
              <p>{i.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
