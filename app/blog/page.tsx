import Link from "next/link";
import { BlogFilter } from "@/components/BlogFilter";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { blogCalendar } from "@/content/blog-calendar";
import { formatDateLong, site } from "@/content/site";
import { publishedPosts } from "@/lib/blog";
import { pageGraph } from "@/lib/schema";
import { buildMetadata, pages } from "@/lib/seo";

// The page is indexable only once a first article is published, so a list of unwritten titles
// never competes with the real pages. Everyone can still read it.
export const metadata = {
  ...buildMetadata("blog"),
  ...(publishedPosts().length === 0 ? { robots: { index: false, follow: true } } : {}),
};

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const supportLink = (to: string) =>
  to === "/pricing" ? { href: "/pricing", label: "Pricing" }
  : to === "/office-space-hsr-layout" ? { href: "/office-space-hsr-layout", label: "Office space in HSR Layout" }
  : to === "/#faq" ? { href: "/#faq", label: "FAQ" }
  : { href: "/#plans", label: "Plans" };

export default function BlogIndex() {
  const entries = blogCalendar.filter((e) => e.date <= site.blogPublishedThrough);
  const topics = Array.from(new Set(entries.map((e) => e.topic)));
  const live = new Set(publishedPosts().map((p) => p.slug));
  const months: { key: string; label: string; items: typeof blogCalendar }[] = [];
  for (const e of entries) {
    const [y, m] = e.date.split("-").map(Number);
    const key = `${y}-${String(m).padStart(2, "0")}`;
    let g = months.find((x) => x.key === key);
    if (!g) months.push((g = { key, label: `${MONTHS[m - 1]} ${y}`, items: [] }));
    g.items.push(e);
  }
  return (
    <>
      <JsonLd data={pageGraph("blog", { trail: true })} />
      <section className="s-sand section">
        <div className="wrap stack">
          <Breadcrumbs trail={[{ name: pages.blog.label }]} />
          <h1 className="h1" style={{ maxWidth: 900 }}>Blogs for teams choosing office space</h1>
          <div className="answer-box measure">
            <p className="lead">
              Rekon Workspace publishes one plain guide each week for teams choosing office space in Bengaluru. Topics cover what managed
              office space is, what it costs, how to compare options, what to ask on a tour and how HSR Layout and nearby areas compare.
              Dates show the week each article is scheduled.
            </p>
          </div>
          <BlogFilter topics={topics} total={entries.length} />
          <nav aria-label="Jump to a month" className="month-jump">
            {months.map((m) => <a key={m.key} href={`#m-${m.key}`}>{m.label}</a>)}
          </nav>
          {months.map((m) => (
            <section key={m.key} id={`m-${m.key}`} data-blog-month aria-labelledby={`h-${m.key}`} className="blog-month">
              <h2 id={`h-${m.key}`} className="h2">{m.label}</h2>
              <ol className="post-list">
                {m.items.map((e) => {
                  const rel = supportLink(e.supports);
                  const isLive = live.has(e.slug);
                  return (
                    <li key={e.slug} data-blog-entry data-topic={e.topic}>
                      <p className="meta-line">
                        <time dateTime={e.date}>{formatDateLong(e.date)}</time> · {e.topic}
                      </p>
                      <h3 className="h3 post-title">{isLive ? <Link href={`/blog/${e.slug}`}>{e.title}</Link> : e.title}</h3>
                      <p className="meta-line">
                        {isLive ? "Read the article. " : "Article in preparation. "}
                        Related: <Link href={rel.href}>{rel.label}</Link>
                      </p>
                    </li>
                  );
                })}
              </ol>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
