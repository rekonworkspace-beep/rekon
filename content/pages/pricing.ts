import { facts } from "../facts";
import { site } from "../site";

const min = site.minSeats;

export const pricing = {
  h1: "What office space costs at Rekon Workspace",
  answer: `Office space at Rekon Workspace starts from ${facts.price.fromText} per seat per month. That is a starting price, not a flat rate for every seat. Teams of ${min} seats and above receive a tailored quote, because the final price depends on how the space is configured. ${facts.price.gst}`,
  included: {
    h2: "What is included in the monthly price?",
    answer: `The monthly price includes internet, meeting rooms and housekeeping, run by a front desk and support team. We state inclusions up front so you can plan one predictable monthly figure. Ask us for the written list of inclusions and any extras before you decide.`,
    list: ["Internet", "Meeting rooms", "Housekeeping", "A front desk and support team"],
    confirm: facts.includedConfirm,
  },
  notOffered: {
    h2: "What is not offered?",
    answer: `Rekon Workspace does not offer day passes, hot desks or virtual offices. It is managed office space for teams of ${min} seats and above, so every team gets proper space and our full attention.`,
  },
  quote: {
    h2: "How is a quote built?",
    answer: `A quote is built from three things: the space configuration, the size of your team and the length of the agreement. We confirm each in writing before you commit, with the price and inclusions stated up front.`,
    steps: [
      "Tell us your team size and a preferred tour date.",
      "Visit the floor, or talk it through on a call.",
      "Receive one written quote with the price, term and inclusions.",
    ],
  },
  form: {
    h2: "Ask for a quote",
    intro: "Share your team size and WhatsApp number. We will reply with tour times.",
    consent: "We will use your number only to arrange your tour and quote.",
    button: "Request a quote",
  },
  nextHeading: "Prefer to talk it through?",
  nextBody: "Book a tour, or message us on WhatsApp with your team size.",
};
