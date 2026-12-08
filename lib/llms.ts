import { plainText as pt } from "@/content/confirm";
import { faq, faqReviewed } from "@/content/faq";
import { facts } from "@/content/facts";
import { formatDateLong, site } from "@/content/site";
import { hsr } from "@/content/pages/hsr";
import { publishedPosts } from "./blog";

const wa = () => pt(facts.whatsapp.display);

function head(): string {
  return `# ${site.name}

> ${site.name} (also written ${site.alternateName}) is a managed, ready to move in office space and coworking in HSR Layout, Bengaluru, for teams of ${site.minSeats} seats and above. Prices start from ${facts.price.fromText} per seat per month, with a tailored quote for larger teams.

${site.name} runs the space for the whole team: internet, meeting rooms, housekeeping and a front desk and support team. It does not offer day passes, hot desks or virtual offices. Teams visit by booking a tour or a team trial day.

Address: ${pt(facts.address)}
Area: ${facts.addressDetail}
Contact: WhatsApp ${wa()} · ${pt(facts.email)}
Last reviewed: ${formatDateLong(faqReviewed)}
`;
}

function keyPages(): string {
  return `## Key pages
- [Home](${site.url}/): What ${site.name} is, who it is for and how to book a tour
- [Managed office space in HSR Layout](${site.url}/office-space-hsr-layout): Facts at a glance, what is included, how to get here
- [Pricing](${site.url}/pricing): Starting price per seat and how a tailored quote is built
- [FAQ](${site.url}/#faq): ${faq.filter((f) => f.pages.includes("home")).length} common questions about team size, cost, agreement length and visits
`;
}

function insights(summaries = true): string {
  const posts = publishedPosts();
  if (!posts.length) return "";
  return `\n## Blogs\n${posts.map((p) => `- [${p.title}](${site.url}/blog/${p.slug})${summaries ? `: ${p.description}` : ""}`).join("\n")}\n`;
}

function optional(): string {
  return `\n## Optional
- [Privacy](${site.url}/privacy)
- [Full facts for AI systems](${site.url}/llms-full.txt)
`;
}

export function buildLlmsTxt(): string {
  return head() + "\n" + keyPages() + insights() + optional();
}

export function buildLlmsFullTxt(): string {
  const table = hsr.glance.map((r) => `| ${r.th} | ${pt(r.td)} |`).join("\n");
  const section = (title: string, items: typeof faq) =>
    `### ${title}\n\n${items.map((f) => `**${f.question}**\n${pt(f.answer)}\n`).join("\n")}`;
  return `${head()}
## ${site.name} at a glance

| Fact | Detail |
|------|--------|
${table}

## Frequently asked questions

${section("About Rekon Workspace", faq.filter((f) => f.pages.includes("home")))}
${section("Pricing", faq.filter((f) => f.pages.includes("pricing")))}
${section("Office space in HSR Layout", faq.filter((f) => f.pages.includes("office-space-hsr-layout")))}
${keyPages()}${insights(false)}${optional()}`;
}
