import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { Txt } from "@/components/Txt";
import { privacy } from "@/content/pages/privacy";
import { formatDateLong, site } from "@/content/site";
import { pageGraph } from "@/lib/schema";
import { buildMetadata, pages } from "@/lib/seo";

export const metadata = buildMetadata("privacy");

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={pageGraph("privacy", { trail: true })} />
      <article className="s-sand section prose">
        <div className="wrap"><div className="measure">
          <Breadcrumbs trail={[{ name: pages.privacy.label }]} />
          <h1 className="h1" style={{ paddingTop: 24 }}>{privacy.h1}</h1>
          <p className="meta-line" style={{ paddingTop: 8 }}>Last updated: {formatDateLong(site.reviewed.privacy)}</p>
          <p className="lead" style={{ paddingTop: 24 }}>{privacy.intro}</p>
          <p><Txt>{privacy.operator}</Txt></p>
          {privacy.sections.map((s) => (
            <section key={s.h2}>
              <h2 className="h2">{s.h2}</h2>
              {s.body.map((b) => <p key={b}><Txt>{b}</Txt></p>)}
            </section>
          ))}
        </div></div>
      </article>
    </>
  );
}
