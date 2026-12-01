import { isProd, site } from "@/content/site";

// One array drives every group. A crawler with its own group does not inherit the * group,
// so Disallow: /api/ is repeated inside each one.

export const searchAndRetrievalBots = [
  "Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User",
  "PerplexityBot", "Perplexity-User", "DuckAssistBot", "Applebot",
];

export const trainingBots = [
  "GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot", "meta-externalagent",
];

const group = (ua: string, allow: boolean) =>
  `User-agent: ${ua}\n${allow ? "Allow: /\nDisallow: /api/" : "Disallow: /"}`;

export function buildRobotsTxt(opts: { prod?: boolean; allowTraining?: boolean } = {}): string {
  const prod = opts.prod ?? isProd;
  const training = opts.allowTraining ?? site.allowAiTraining;
  if (!prod) return "User-agent: *\nDisallow: /\n";
  const groups = [
    group("*", true),
    ...searchAndRetrievalBots.map((b) => group(b, true)),
    ...trainingBots.map((b) => group(b, training)),
  ];
  return `${groups.join("\n\n")}\n\nSitemap: ${site.url}/sitemap.xml\n`;
}
