// Single source of site wide configuration. Flip a value here and every page, schema block,
// llms.txt and form option follows.

export type SiteEnv = "production" | "preview" | "development";

const rawEnv = process.env.SITE_ENV;
export const siteEnv: SiteEnv =
  rawEnv === "production" || rawEnv === "preview" ? rawEnv : "development";
export const isProd = siteEnv === "production";

export const site = {
  name: "Rekon Workspace",
  alternateName: "Rekon Work Space",
  tagline: "One team. One roof.",
  supportingLine: "Room for the whole team.",
  locale: "en-IN",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.rekonworkspace.in").replace(/\/$/, ""),

  /** Open item A. Minimum team size, read by copy, schema, meta, llms.txt and the plan finder. */
  minSeats: 50,
  maxSeatsStated: 200,
  /** Open item F. Optional. Shown only when set. Do not guess. */
  totalSeats: undefined as number | undefined,

  /** Hero video starts after idle unless the visitor prefers reduced motion. */
  autoplayHero: true,

  allowAiTraining: process.env.ALLOW_AI_TRAINING !== "false",
  showFounder: process.env.NEXT_PUBLIC_SHOW_FOUNDER === "true",

  /** Blog topics dated after this day stay hidden. Move it forward to release the next weeks. */
  blogPublishedThrough: "2026-12-28",

  /** Keep in sync with the dates the content was actually reviewed. */
  reviewed: { faq: "2026-12-01", pricing: "2026-12-01", landing: "2026-12-01", privacy: "2026-12-01" },

  instagram: { handle: "@rekon.workspace", url: "https://www.instagram.com/rekon.workspace/" },
  facebook: { url: "https://www.facebook.com/rekonworkspace/" },
  x: { url: "https://x.com/rekonworkspace" },
} as const;

/** Formats a seat band list from the minimum, e.g. 50 to 100, 100 to 150, 150 to 200, 200 and above. */
export function seatBands(): { value: string; label: string; short: string }[] {
  const edges = Array.from(
    new Set([site.minSeats, ...[100, 150, 200].filter((e) => e > site.minSeats)]),
  ).sort((a, b) => a - b);
  const bands = edges.slice(0, -1).map((from, i) => {
    const to = edges[i + 1];
    return { value: `${from}-${to}`, label: `${from} to ${to} seats`, short: `${from} to ${to}` };
  });
  const last = edges[edges.length - 1];
  bands.push({ value: `${last}+`, label: `${last} seats and above`, short: `${last} and above` });
  return bands;
}

export function formatDateLong(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  return `${d} ${months[m - 1]} ${y}`;
}

/** Indian digit grouping: 5500 becomes ₹5,500 and 150000 becomes ₹1,50,000. */
export function formatINR(n: number): string {
  const s = String(Math.round(n));
  if (s.length <= 3) return `₹${s}`;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `₹${rest},${last3}`;
}
