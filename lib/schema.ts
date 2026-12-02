import { plainText as pt } from "@/content/confirm";
import { facts } from "@/content/facts";
import { mainLocation } from "@/content/locations";
import { site } from "@/content/site";
import type { FaqItem } from "@/content/faq";
import type { Post } from "./blog";
import { abs, pages, type PageKey } from "./seo";

// Typed helpers that emit one @graph per page. Everything is built from content data, and every
// property describes content that is visible on the page.

export type Node = Record<string, unknown>;

export const ids = {
  org: `${site.url}/#organization`,
  local: `${site.url}/#localbusiness`,
  website: `${site.url}/#website`,
  page: (path: string) => `${abs(path)}#webpage`,
  crumbs: (path: string) => `${abs(path)}#breadcrumb`,
  faq: (path: string) => `${abs(path)}#faq`,
  offer: `${abs("/pricing")}#offer`,
};

function hoursSpec() {
  if (!facts.hours) return pt(facts.hoursText);
  return facts.hours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.days,
    opens: h.opens,
    closes: h.closes,
  }));
}

export function organization(): Node {
  const sameAs = [facts.instagramUrl, facts.facebookUrl, facts.xUrl, facts.gbpUrl, facts.linkedinUrl].filter(Boolean);
  return {
    "@type": "Organization",
    "@id": ids.org,
    name: site.name,
    alternateName: [site.alternateName],
    url: `${site.url}/`,
    logo: abs("/brand/rekon-icon-navy.png"),
    sameAs,
  };
}

export function localBusiness(): Node {
  const loc = mainLocation();
  const geo = loc.geo ?? { lat: pt("{{CONFIRM:latitude}}"), lng: pt("{{CONFIRM:longitude}}") };
  return {
    "@type": "LocalBusiness",
    "@id": ids.local,
    name: site.name,
    alternateName: [site.alternateName],
    parentOrganization: { "@id": ids.org },
    url: `${site.url}/`,
    logo: abs("/brand/rekon-icon-navy.png"),
    description: `Managed, ready to move in office space for teams of ${site.minSeats} seats and above in HSR Layout, Bengaluru.`,
    image: abs("/og/rekon-og.png"),
    telephone: pt(facts.phone),
    email: pt(facts.email),
    address: {
      "@type": "PostalAddress",
      streetAddress: pt(facts.addressParts.street),
      addressLocality: facts.addressParts.city,
      addressRegion: facts.addressParts.region,
      postalCode: facts.addressParts.postalCode,
      addressCountry: facts.addressParts.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: geo.lat, longitude: geo.lng },
    hasMap: facts.gbpUrl ?? pt("{{CONFIRM:Google Maps URL}}"),
    openingHoursSpecification: hoursSpec(),
    areaServed: { "@type": "Place", name: "HSR Layout, Bengaluru" },
    knowsAbout: ["managed office space", "coworking", "office space for teams"],
    sameAs: [facts.instagramUrl, facts.facebookUrl, facts.xUrl, facts.gbpUrl, facts.linkedinUrl].filter(Boolean),
  };
}

export function website(): Node {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    url: `${site.url}/`,
    name: site.name,
    alternateName: [site.alternateName],
    inLanguage: "en-IN",
    publisher: { "@id": ids.org },
  };
}

export function webPage(path: string, name: string, description: string, extra: Node = {}): Node {
  return {
    "@type": "WebPage",
    "@id": ids.page(path),
    url: abs(path),
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": ids.website },
    about: { "@id": ids.local },
    publisher: { "@id": ids.org },
    ...extra,
  };
}

export function breadcrumbs(path: string, trail: { name: string; path: string }[]): Node {
  const all = [{ name: pages.home.label, path: "/" }, ...trail];
  return {
    "@type": "BreadcrumbList",
    "@id": ids.crumbs(path),
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };
}

export function faqPage(path: string, items: Pick<FaqItem, "question" | "answer">[]): Node {
  return {
    "@type": "FAQPage",
    "@id": ids.faq(path),
    url: abs(path),
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: pt(f.answer) },
    })),
  };
}

export function startingOffer(): Node {
  return {
    "@type": "Offer",
    "@id": ids.offer,
    name: "Team floor at Rekon Workspace, starting price",
    description: `Starting price per seat per month for managed office space in HSR Layout. Teams of ${site.minSeats} seats and above receive a tailored quote because the final price depends on the space configuration.`,
    url: abs("/pricing"),
    priceCurrency: facts.price.currency,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      priceCurrency: facts.price.currency,
      price: facts.price.from,
      unitText: facts.price.unit,
    },
    seller: { "@id": ids.org },
    areaServed: { "@type": "Place", name: "HSR Layout, Bengaluru" },
  };
}

export function blogPosting(post: Post): Node {
  const path = `/blog/${post.slug}`;
  return {
    "@type": "BlogPosting",
    "@id": `${abs(path)}#article`,
    headline: post.title,
    description: post.description,
    mainEntityOfPage: { "@id": ids.page(path) },
    author: { "@type": "Organization", name: post.author, url: `${site.url}/` },
    publisher: { "@id": ids.org },
    datePublished: post.datePublished,
    dateModified: post.dateUpdated,
    image: abs("/og/rekon-og.png"),
    inLanguage: "en-IN",
  };
}

const base = (): Node[] => [organization(), localBusiness(), website()];

export function graph(nodes: Node[]): { "@context": string; "@graph": Node[] } {
  return { "@context": "https://schema.org", "@graph": [...base(), ...nodes] };
}

export function pageGraph(
  key: PageKey,
  opts: { faq?: Pick<FaqItem, "question" | "answer">[]; offer?: boolean; trail?: boolean } = {},
) {
  const p = pages[key];
  const nodes: Node[] = [webPage(p.path, p.title, p.description)];
  if (opts.trail) nodes.push(breadcrumbs(p.path, [{ name: p.label, path: p.path }]));
  if (opts.faq?.length) nodes.push(faqPage(p.path, opts.faq));
  if (opts.offer) nodes.push(startingOffer());
  return graph(nodes);
}
