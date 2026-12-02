import { confirm } from "./confirm";
import { formatINR, site } from "./site";

// The fact sheet. Nothing is stated on the site unless it is here (brief section 4).
// Never add: member counts, years in operation, awards, ratings, review counts, client names,
// square footage, seat totals or travel times.

const digits = (s?: string) => (s ?? "").replace(/\D/g, "");

const whatsappDigits = digits(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER);
const phoneRaw = process.env.NEXT_PUBLIC_BUSINESS_PHONE?.trim();
const emailRaw = process.env.NEXT_PUBLIC_COMPANY_EMAIL?.trim();

function displayIndianNumber(d: string): string {
  const n = d.startsWith("91") && d.length === 12 ? d.slice(2) : d;
  return n.length === 10 ? `+91 ${n.slice(0, 5)} ${n.slice(5)}` : `+${d}`;
}

const lat = parseFloat(process.env.NEXT_PUBLIC_GEO_LAT ?? "");
const lng = parseFloat(process.env.NEXT_PUBLIC_GEO_LNG ?? "");

export type OpeningHours = { days: string[]; opens: string; closes: string }[];
function parseHours(): OpeningHours | undefined {
  try {
    const v = JSON.parse(process.env.NEXT_PUBLIC_OPENING_HOURS ?? "");
    return Array.isArray(v) ? (v as OpeningHours) : undefined;
  } catch {
    return undefined;
  }
}

const priceFrom = 5500;

export const facts = {
  name: site.name,
  alternateName: site.alternateName,
  whatItIs: "managed, ready to move in office space and coworking for whole teams",
  audience: `teams of ${site.minSeats} seats and above`,
  area: "HSR Layout, Bengaluru (Bangalore) 560102",
  areaShort: "HSR Layout, Bengaluru",
  /** Open item B. Confirmed by the site owner on 2 December 2026. Never print the legal 7th Sector address. */
  address: "151, Opp. Outer Ring Road, Jakkasandra, 5th Sector, HSR Layout, Bengaluru 560102",
  addressParts: {
    street: "151, Opp. Outer Ring Road, Jakkasandra, 5th Sector",
    locality: "HSR Layout",
    city: "Bengaluru",
    region: "Karnataka",
    postalCode: "560102",
    country: "IN",
  },
  addressDetail: "HSR Layout 5th Sector, opposite the Outer Ring Road, Bengaluru (Bangalore) 560102",
  price: {
    from: priceFrom,
    fromText: formatINR(priceFrom),
    unit: "per seat per month",
    currency: "INR",
    statement: `from ${formatINR(priceFrom)} per seat per month`,
    note: `Final price depends on your space. ${site.minSeats} seats and above receive a tailored quote.`,
    gst: confirm("GST wording"),
  },
  included: "Internet, meeting rooms, housekeeping, and a front desk and support team",
  includedConfirm: confirm("inclusions list"),
  agreement: `Team agreements typically run from 12 to 36 months, and larger or growing teams can ask for flexible terms.`,
  agreementConfirm: confirm("term"),
  notOffered: "Day passes, hot desks and virtual offices",
  visit: "Book a tour, or bring the whole team for a team trial day",
  trialConfirm: confirm("trial day terms"),
  replyPromise: "A person replies the same day with tour times",
  replyConfirm: confirm("reply promise"),
  parkingConfirm: confirm("parking and travel times"),
  hours: parseHours(),
  hoursText: parseHours()
    ? parseHours()!.map((h) => `${h.days.join(", ")} ${h.opens} to ${h.closes}`).join("; ")
    : confirm("opening hours"),
  phone: phoneRaw || confirm("business phone"),
  phoneHref: phoneRaw ? `tel:+${digits(phoneRaw)}` : undefined,
  email: emailRaw || confirm("company email"),
  whatsapp: {
    digits: whatsappDigits || undefined,
    display: whatsappDigits ? displayIndianNumber(whatsappDigits) : confirm("WhatsApp business number"),
  },
  geo: Number.isFinite(lat) && Number.isFinite(lng) ? { lat, lng } : undefined,
  mapsEmbedUrl: process.env.NEXT_PUBLIC_MAPS_EMBED_URL || undefined,
  gbpUrl: process.env.NEXT_PUBLIC_GBP_URL || undefined,
  linkedinUrl: process.env.NEXT_PUBLIC_LINKEDIN_URL || undefined,
  instagramUrl: site.instagram.url,
  facebookUrl: site.facebook.url,
  xUrl: site.x.url,
  founder: { name: "Akhil Godavarthy", role: "Founder", consent: site.showFounder },
} as const;

/** https://wa.me link with a prefilled message. Works without a number (visitor picks the contact). */
export function whatsappLink(text: string): string {
  const n = facts.whatsapp.digits;
  return `https://wa.me/${n ?? ""}?text=${encodeURIComponent(text)}`;
}

export const whatsappMessages = {
  generic: `Hello ${site.name}, I would like to talk about space for my team. Sent from your website.`,
  plans: `Hello ${site.name}, I am looking at the custom plan for a larger or growing team. Sent from your website.`,
  faq: `Hello ${site.name}, I have a question after reading your FAQ. Sent from your website.`,
  card: `Hello ${site.name}, I would like tour times for my team. Sent from your website.`,
  forTeam: (size: string) =>
    `Hello ${site.name}, I am looking at space for a team of ${size}. Sent from your website.`,
};
