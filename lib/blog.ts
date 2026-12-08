import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { isProd } from "@/content/site";

export type Post = {
  slug: string;
  title: string;
  description: string;
  answer: string;
  keyTakeaways: string[];
  datePublished: string;
  dateUpdated: string;
  draft: boolean;
  related: { href: string; label: string }[];
  faq: { question: string; answer: string }[];
  brief?: Record<string, unknown>;
  body: string;
  readingMinutes: number;
};

const dir = path.join(process.cwd(), "content", "blog");

/** Drafts are never built unless SHOW_DRAFTS=true outside production (then they carry noindex). */
export const showDrafts = !isProd && process.env.SHOW_DRAFTS === "true";

export function getAllPosts(): Post[] {
  if (!fs.existsSync(dir)) return [];
  const posts = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, f), "utf8"));
      return {
        slug: f.replace(/\.mdx$/, ""),
        title: data.title ?? "",
        description: data.description ?? "",
        answer: data.answer ?? "",
        keyTakeaways: data.keyTakeaways ?? [],
        datePublished: data.datePublished ?? "",
        dateUpdated: data.dateUpdated ?? data.datePublished ?? "",
        draft: data.draft === true,
        related: data.related ?? [],
        faq: data.faq ?? [],
        brief: data.brief,
        body: content,
        readingMinutes: Math.max(1, Math.round(content.split(/\s+/).filter(Boolean).length / 220)),
      } satisfies Post;
    })
    .filter((p) => showDrafts || !p.draft)
    .sort((a, b) => (a.datePublished < b.datePublished ? 1 : -1));
  return posts;
}

export const publishedPosts = () => getAllPosts().filter((p) => !p.draft);
export const getPost = (slug: string) => getAllPosts().find((p) => p.slug === slug);
