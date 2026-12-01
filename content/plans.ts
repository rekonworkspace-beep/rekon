import { facts, whatsappLink, whatsappMessages } from "./facts";
import { site } from "./site";

export type Plan = {
  id: string;
  visible: boolean;
  variant: "dark" | "light";
  label: string;
  name: string;
  blurb: string;
  price: string;
  priceUnit: string;
  note?: string;
  cta: { label: string; href: string; style: "primary" | "outline"; track: "tour_cta_click" | "whatsapp_click" };
};

// Open item E: the private suite card is built but hidden until the client confirms it exists.
export const plans: Plan[] = [
  {
    id: "team-floor",
    visible: true,
    variant: "dark",
    label: `${site.minSeats} seats and above`,
    name: "Team floor",
    blurb: "Your own team area, with meeting rooms and a team that runs it for you.",
    price: `From ${facts.price.fromText}`,
    priceUnit: facts.price.unit,
    note: facts.price.note,
    cta: { label: "Book a tour", href: "#contact", style: "primary", track: "tour_cta_click" },
  },
  {
    id: "private-suite",
    visible: false,
    variant: "light",
    label: "Private",
    name: "Private suite",
    blurb: "An enclosed, furnished room inside your team area.",
    price: "Enquire",
    priceUnit: "per month",
    cta: { label: "See plans", href: "#contact", style: "outline", track: "tour_cta_click" },
  },
  {
    id: "custom",
    visible: true,
    variant: "light",
    label: "Bespoke",
    name: "Custom for your team",
    blurb: "Larger or growing teams with flexible terms.",
    price: "Enquire",
    priceUnit: "tailored to your plans",
    cta: { label: "Message us", href: whatsappLink(whatsappMessages.plans), style: "outline", track: "whatsapp_click" },
  },
];

export const visiblePlans = () => plans.filter((p) => p.visible);
