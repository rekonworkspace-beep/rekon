import type { MetadataRoute } from "next";
import { publishedPosts } from "@/lib/blog";
import { abs, pages, type PageKey } from "@/lib/seo";

// Real pages only. lastmod is the date that page's content was last reviewed, never the build date.
export default function sitemap(): MetadataRoute.Sitemap {
  const keys: PageKey[] = ["home", "office-space-hsr-layout", "pricing", "privacy"];
  const posts = publishedPosts();
  const entries: MetadataRoute.Sitemap = keys.map((k) => ({
    url: abs(pages[k].path), lastModified: pages[k].lastmod, changeFrequency: "monthly", priority: pages[k].priority,
  }));
  if (posts.length) {
    entries.push({ url: abs("/blog"), lastModified: posts[0].dateUpdated, changeFrequency: "weekly", priority: 0.6 });
    for (const p of posts) entries.push({ url: abs(`/blog/${p.slug}`), lastModified: p.dateUpdated, changeFrequency: "monthly", priority: 0.5 });
  }
  return entries;
}
