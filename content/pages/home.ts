import { facts } from "../facts";
import { site } from "../site";

const seatLine = site.totalSeats ? ` Room for ${site.totalSeats} seats.` : "";

export const home = {
  eyebrow: `Managed office space for teams of ${site.minSeats}+ · ${facts.areaShort}`,
  h1: site.tagline,
  tag: site.supportingLine,
  lead: `Rekon Workspace is a managed, ready to move in office space for teams of ${site.minSeats} seats and above in HSR Layout, Bengaluru, close to the Outer Ring Road. We run the space for you, so your whole team can get on with work.`,
  heroCta: { label: "Book a tour", href: "#contact" },
  heroLink: { label: "See plans", href: "#plans" },
  heroImageAlt: "The Rekon Workspace floor in HSR Layout, Bengaluru, with a team at work in natural light",

  finder: {
    eyebrow: "Find your fit",
    heading: "Tell us about your team",
    consent: "We will use your number only to arrange your tour.",
  },

  why: {
    eyebrow: "01 · Why Rekon",
    heading: "Everything your team needs, under one roof.",
    items: [
      {
        title: "One address",
        body: `Your whole team works in one place in HSR Layout, close to where your people live.${seatLine}`,
      },
      {
        title: "One cost",
        body: "A predictable monthly price, with internet, meeting rooms and housekeeping stated up front.",
      },
      {
        title: "One team",
        body: "A front desk and support team that runs the space and knows you by name.",
      },
    ],
  },

  plans: {
    eyebrow: "02 · Plans",
    heading: "Find the right space for your team.",
    trial: {
      eyebrow: "Team trial",
      heading: "Not sure yet? Bring the whole team for a day.",
      cta: "Book a team trial",
    },
  },

  faq: {
    label: "Questions",
    heading: "Good to know before you visit",
    next: "Still have a question?",
    nextLink: "Message us on WhatsApp.",
  },

  contact: {
    eyebrow: "04 · Get in touch",
    heading: "Reach us the way that suits you",
    intro: "Chat with our assistant, message us on WhatsApp or leave your details. A person replies the same day with tour times.",
    chat: { title: "Rekon assistant", subtitle: "Scripted questions, then a person follows up" },
    wa: {
      title: "Message us on WhatsApp",
      body: "The fastest way to get tour times, plans and directions. A person replies the same day.",
      button: "Message us on WhatsApp",
      qrNote: "Scan to open a chat from your phone.",
    },
    callback: { title: "Request a call back", button: "Request a call back" },
  },

  find: {
    eyebrow: "Find us",
    heading: "Close to where your people live.",
    note: "Open Google Maps for directions.",
  },

  about: {
    heading: "Who runs the space",
    body: `${facts.founder.name} runs Rekon Workspace and is available to meet teams on a tour. Write to ${facts.email} or message us on WhatsApp.`,
  },

  instagram: { heading: "A peek inside", linkLabel: `${site.instagram.handle} on Instagram` },
};
