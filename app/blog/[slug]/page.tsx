import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import type { FaqItem } from "@/content/faq";
import { formatDateLong } from "@/content/site";
import { getAllPosts, getPost } from "@/lib/blog";
import { blogPosting, breadcrumbs, faqPage, graph, webPage } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => getAllPosts().map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const m = buildMetadata("custom", { path: `/blog/${post.slug}`, title: `${post.title} | Rekon Workspace`, description: post.description, type: "article" });
  return post.draft ? { ...m, robots: { index: false, follow: false } } : m;
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const path = `/blog/${post.slug}`;
  const faqItems: FaqItem[] = post.faq.map((f, i) => ({
    slug: `faq-${i + 1}`, question: f.question, answer: f.answer, confirm: [], pages: ["home"],
  }));
  const nodes = [
    webPage(path, post.title, post.description),
    blogPosting(post),
    breadcrumbs(path, [{ name: "Insights", path: "/blog" }, { name: post.title, path }]),
    ...(faqItems.length ? [faqPage(path, faqItems)] : []),
  ];
  return (
    <>
      <JsonLd data={graph(nodes)} />
      {post.draft && <p className="draft-banner">Draft preview. This article is not published and carries noindex.</p>}
      <article className="s-sand section prose">
        <div className="wrap"><div className="measure">
          <Breadcrumbs trail={[{ name: "Insights", path: "/blog" }, { name: post.title }]} />
          <h1 className="h1" style={{ paddingTop: 24 }}>{post.title}</h1>
          <p className="meta-line" style={{ paddingTop: 8 }}>
            By {post.author} · Published {formatDateLong(post.datePublished)} · Updated {formatDateLong(post.dateUpdated)}
          </p>
          <div className="answer-box" style={{ marginTop: 24 }}><p className="lead">{post.answer}</p></div>
          {post.keyTakeaways.length > 0 && (
            <div className="takeaways" style={{ marginTop: 24 }}>
              <p className="h3">Key takeaways</p>
              <ul>{post.keyTakeaways.map((k) => <li key={k}>{k}</li>)}</ul>
            </div>
          )}
          <MDXRemote source={post.body} />
          {post.related.length > 0 && (
            <>
              <h2 className="h2">Related</h2>
              <ul>{post.related.map((r) => <li key={r.href}><Link href={r.href}>{r.label}</Link></li>)}</ul>
            </>
          )}
        </div></div>
      </article>
      {faqItems.length > 0 && <FaqSection items={faqItems} id="post-faq" heading="Questions on this topic" reviewed={post.dateUpdated} />}
    </>
  );
}
