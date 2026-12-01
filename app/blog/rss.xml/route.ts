import { site } from "@/content/site";
import { publishedPosts } from "@/lib/blog";

export const dynamic = "force-static";
const esc = (s: string) => s.replace(/[<>&"']/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[c]!);

export function GET() {
  const items = publishedPosts()
    .map((p) => `<item><title>${esc(p.title)}</title><link>${site.url}/blog/${p.slug}</link><guid>${site.url}/blog/${p.slug}</guid><pubDate>${new Date(p.datePublished).toUTCString()}</pubDate><description>${esc(p.description)}</description></item>`)
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${esc(site.name)} Insights</title><link>${site.url}/blog</link><description>Plain answers for teams choosing managed office space in Bengaluru.</description><language>en-IN</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}
