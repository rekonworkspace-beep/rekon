import type { Metadata } from "next";
import { facts } from "@/content/facts";
import { isProd, site } from "@/content/site";

export type PageKey = "home" | "office-space-hsr-layout" | "pricing" | "blog" | "privacy";

export const pages: Record<
  PageKey,
  { path: string; title: string; description: string; label: string; lastmod: string; primary: string; priority: number }
> = {
  home: {
    path: "/",
    title: `Office Space for ${site.minSeats}+ Seats in HSR Layout | ${site.name}`,
    description: `Managed, ready to move in office space for teams of ${site.minSeats} seats and above in HSR Layout, Bangalore. Prices from ${facts.price.fromText} per seat per month. Book a tour with us.`,
    label: "Home",
    lastmod: site.reviewed.landing,
    primary: "office space",
    priority: 1,
  },
  "office-space-hsr-layout": {
    path: "/office-space-hsr-layout",
    title: `Managed Office Space in HSR Layout | ${site.name}`,
    description: `Your own team area, meeting rooms and a team that runs the space, on the Outer Ring Road in HSR Layout. See what is included and book a tour of the floor.`,
    label: "Managed office space in HSR Layout",
    lastmod: site.reviewed.landing,
    primary: "office space in HSR Layout",
    priority: 0.9,
  },
  pricing: {
    path: "/pricing",
    title: `Office Space Pricing in Bengaluru | ${site.name}`,
    description: `From ${facts.price.fromText} per seat per month, with internet, meeting rooms and housekeeping stated up front. Teams of ${site.minSeats} seats and above get a tailored quote after a call.`,
    label: "Pricing",
    lastmod: site.reviewed.pricing,
    primary: "office space",
    priority: 0.9,
  },
  blog: {
    path: "/blog",
    title: `Blogs on Managed Office Space for Teams | ${site.name}`,
    description: `Plain guides for teams choosing office space in Bengaluru: what to compare, what it costs and how to decide. One new topic every week, starting in July 2026.`,
    label: "Blogs",
    lastmod: site.reviewed.landing,
    primary: "managed office space",
    priority: 0.6,
  },
  privacy: {
    path: "/privacy",
    title: `Privacy Notice and Data Requests | ${site.name}`,
    description: `How ${site.name} collects, uses and keeps the details you share through our forms, WhatsApp and analytics, and how to ask us to correct or delete them.`,
    label: "Privacy",
    lastmod: site.reviewed.privacy,
    primary: "privacy",
    priority: 0.3,
  },
};

export const abs = (path: string) => `${site.url}${path === "/" ? "/" : path}`;

export function buildMetadata(
  key: PageKey | "custom",
  custom?: { path: string; title: string; description: string; image?: string; type?: "website" | "article" },
): Metadata {
  const p = key === "custom" ? custom! : pages[key];
  const url = abs(p.path);
  const image = (custom?.image ?? "/og/rekon-og.png");
  return {
    title: { absolute: p.title },
    description: p.description,
    alternates: { canonical: url },
    robots: isProd ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      type: custom?.type ?? "website",
      url,
      siteName: site.name,
      title: p.title,
      description: p.description,
      locale: "en_IN",
      images: [{ url: abs(image), width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
    },
    twitter: { card: "summary_large_image", title: p.title, description: p.description, images: [abs(image)] },
  };
}
