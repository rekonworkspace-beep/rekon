import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { formatDateLong } from "@/content/site";
import { getAllPosts, publishedPosts } from "@/lib/blog";
import { pageGraph } from "@/lib/schema";
import { buildMetadata, pages } from "@/lib/seo";

// The index stays out of search until a first article is published.
export const metadata = {
  ...buildMetadata("blog"),
  ...(publishedPosts().length === 0 ? { robots: { index: false, follow: false } } : {}),
};

export default function BlogIndex() {
  const posts = getAllPosts();
  return (
    <>
      <JsonLd data={pageGraph("blog", { trail: true })} />
      <section className="s-sand section">
        <div className="wrap stack">
          <Breadcrumbs trail={[{ name: pages.blog.label }]} />
          <h1 className="h1">Insights for teams choosing office space</h1>
          <p className="lead measure">Plain answers on managed office space in Bengaluru: what to compare, what it costs and how to decide.</p>
          {posts.length === 0 ? (
            <p>New articles are on the way.</p>
          ) : (
            <ul className="post-list">
              {posts.map((p) => (
                <li key={p.slug}>
                  <h2 className="h2"><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2>
                  <p className="meta-line">Updated {formatDateLong(p.dateUpdated)}</p>
                  <p className="measure">{p.description}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
