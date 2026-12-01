import { confirm } from "./confirm";
import { facts } from "./facts";
import { site } from "./site";

export type FaqItem = {
  slug: string;
  question: string;
  answer: string; // 40 to 70 words, first sentence answers the question
  confirm: string[]; // labels of tokens inside the answer
  pages: ("home" | "pricing" | "office-space-hsr-layout")[];
  /** Allowed to say day passes, hot desks or virtual offices (a negative statement). */
  negative?: boolean;
};

const min = site.minSeats;
const from = facts.price.fromText;

export const faq: FaqItem[] = [
  {
    slug: "who-is-rekon-workspace-for",
    question: "Who is Rekon Workspace for?",
    answer: `Rekon Workspace is for small and medium sized teams of ${min} seats and above who want a professional place to work close to home in HSR Layout, Bengaluru. Founders, operations heads and people teams use it to bring a whole team under one roof, with the space run for them.`,
    confirm: [],
    pages: ["home"],
  },
  {
    slug: "minimum-team-size",
    question: "Is there a minimum team size?",
    answer: `Yes. Rekon Workspace is built for teams of ${min} seats and above. We do not offer individual desks, hot desks or day passes. If your team is smaller today but growing, message us and we will tell you honestly whether Rekon fits now or later.`,
    confirm: [],
    pages: ["home"],
    negative: true,
  },
  {
    slug: "office-space-in-hsr-layout",
    question: "What kind of office space does Rekon Workspace offer in HSR Layout?",
    answer: `Rekon Workspace offers managed, ready to move in office space for whole teams in HSR Layout, close to the Outer Ring Road. Your team gets its own area, meeting rooms and a front desk and support team that runs the space, so there is no fit out for you to plan or manage.`,
    confirm: [],
    pages: ["home"],
  },
  {
    slug: "office-space-cost",
    question: "How much does office space at Rekon Workspace cost?",
    answer: `Plans start from ${from} per seat per month. That is a starting price, not a flat rate for every seat. For teams of ${min} seats and above the final price depends on the space and how it is configured, so we give a tailored quote after a short call or a tour. ${facts.price.gst}`,
    confirm: ["GST wording"],
    pages: ["home"],
  },
  {
    slug: "monthly-cost-inclusions",
    question: "What is included in the monthly cost?",
    answer: `Your monthly cost includes internet, meeting rooms and housekeeping, run by the Rekon team at the front desk. We state inclusions up front so you can plan one predictable monthly figure. Ask us for the written list of inclusions and any extras before you decide. ${facts.includedConfirm}`,
    confirm: ["inclusions list"],
    pages: ["home"],
  },
  {
    slug: "agreement-length",
    question: "How long is the agreement?",
    answer: `Team agreements at Rekon Workspace typically run from 12 to 36 months, and larger or growing teams can ask for flexible terms. We put the length, notice period and price in writing before you commit, so there is nothing to guess later. If your plans may change during the term, tell us early. ${facts.agreementConfirm}`,
    confirm: ["term"],
    pages: ["home"],
  },
  {
    slug: "visit-before-you-decide",
    question: "Can we visit before we decide?",
    answer: `Yes. Book a tour and we will show you the floor, the meeting rooms and the team area. A person replies the same day with tour times. If you want to be sure, bring the whole team for a trial day and see how everyone works in the space. ${facts.trialConfirm}`,
    confirm: ["trial day terms"],
    pages: ["home"],
  },
  {
    slug: "where-is-rekon-workspace",
    question: "Where is Rekon Workspace and how do I get there?",
    answer: `Rekon Workspace is at ${facts.address}, in HSR Layout 5th Sector, opposite the Outer Ring Road. It is close to Silk Board, Agara and Koramangala, which suits teams whose people live nearby. Message us on WhatsApp if you would like directions. ${confirm("address, parking and travel times")}`,
    confirm: ["address", "address, parking and travel times"],
    pages: ["home"],
  },
  {
    slug: "day-passes-hot-desks-virtual-offices",
    question: "Do you offer day passes, hot desks or virtual offices?",
    answer: `No, not at the moment. Rekon Workspace focuses on managed office space for teams of ${min} seats and above, so every team gets proper space and our full attention. If that is what you are looking for, book a tour and we will show you the floor.`,
    confirm: [],
    pages: ["home"],
    negative: true,
  },
  {
    slug: "space-grows-with-team",
    question: "Can the space grow as my team grows?",
    answer: `Talk to us early. Rekon Workspace offers custom plans for larger and growing teams with flexible terms, and we will tell you honestly what space is available and when. Message us on WhatsApp with your team size today and where you expect to be in a year.`,
    confirm: [],
    pages: ["home"],
  },

  // /pricing
  {
    slug: "price-per-seat-or-team",
    question: "Is the starting price per seat or for the whole team?",
    answer: `The starting price is per seat per month. Plans start from ${from} per seat per month, which is a starting point, not a flat rate for every seat. For teams of ${min} seats and above the final price depends on how your space is configured, so we give a tailored quote.`,
    confirm: [],
    pages: ["pricing"],
  },
  {
    slug: "why-tailored-quote",
    question: `Why is there a tailored quote for ${min} seats and above?`,
    answer: `Because the cost per seat changes with the space. Team size, how the floor is configured and the length of your agreement all shape the final price, so one fixed list would mislead you. After a short call or a tour we send one written quote that states what is included.`,
    confirm: [],
    pages: ["pricing"],
  },
  {
    slug: "what-changes-the-price",
    question: "What can change the price of office space for my team?",
    answer: `Three things shape the price: the size of your team, how the space is configured and the length of your agreement. Meeting room needs and any extras agreed in writing can also change the monthly figure. We state every item up front, so there are no surprises later. ${facts.includedConfirm}`,
    confirm: ["inclusions list"],
    pages: ["pricing"],
  },
  {
    slug: "price-for-fewer-seats",
    question: `Is there a price for fewer than ${min} seats?`,
    answer: `Not at the moment. Rekon Workspace is built for teams of ${min} seats and above, and we do not offer individual desks, hot desks or day passes. If your team is smaller today but growing, message us and we will tell you honestly whether Rekon fits now or later.`,
    confirm: [],
    pages: ["pricing"],
    negative: true,
  },
  {
    slug: "how-to-get-a-quote",
    question: "How do I get a quote for my team?",
    answer: `Book a tour or send us your team size and we will reply with tour times. Share your seat count, a preferred date and your WhatsApp number in the form on this page. We build the quote around what you need, and we put the price, term and inclusions in writing before you commit. ${facts.replyConfirm}`,
    confirm: ["reply promise"],
    pages: ["pricing"],
  },

  // /office-space-hsr-layout
  {
    slug: "hsr-layout-location",
    question: "Where is Rekon Workspace in HSR Layout?",
    answer: `Rekon Workspace is in HSR Layout 5th Sector, opposite the Outer Ring Road, in Jakkasandra, Bengaluru 560102. The full address is ${facts.address}. It is close to Silk Board and Agara, so it suits teams whose people live in HSR Layout and nearby. ${facts.parkingConfirm}`,
    confirm: ["address", "parking and travel times"],
    pages: ["office-space-hsr-layout"],
  },
  {
    slug: "ready-to-move-in",
    question: "Is the office space in HSR Layout ready to move in?",
    answer: `Yes. Rekon Workspace is managed, ready to move in office space, so your team arrives to a working floor with internet, meeting rooms and housekeeping in place. There is no fit out for you to plan. Ask us for the written list of what is included before you decide. ${facts.includedConfirm}`,
    confirm: ["inclusions list"],
    pages: ["office-space-hsr-layout"],
  },
  {
    slug: "rent-a-team-area",
    question: "Can we rent our own team area in HSR Layout?",
    answer: `Yes. Rekon Workspace gives teams of ${min} seats and above their own team area, with meeting rooms and a front desk and support team that runs the space. For larger or growing teams we offer custom plans with flexible terms. Message us your team size and we will say honestly what is available.`,
    confirm: [],
    pages: ["office-space-hsr-layout"],
  },
  {
    slug: "near-silk-board-outer-ring-road",
    question: "Is Rekon Workspace near Silk Board and the Outer Ring Road?",
    answer: `Yes. Rekon Workspace is opposite the Outer Ring Road in HSR Layout 5th Sector, close to Silk Board, Agara and Koramangala. We do not quote travel times here because they change with traffic. If the commute matters to your team, visit at the time your people would travel. ${facts.parkingConfirm}`,
    confirm: ["parking and travel times"],
    pages: ["office-space-hsr-layout"],
  },
  {
    slug: "hsr-layout-price",
    question: "What does managed office space in HSR Layout cost?",
    answer: `Plans start from ${from} per seat per month. That is a starting price, not a flat rate for every seat. For teams of ${min} seats and above the final price depends on how the space is configured, so we give a tailored quote after a short call or a tour.`,
    confirm: [],
    pages: ["office-space-hsr-layout"],
  },
];

export const faqReviewed = site.reviewed.faq;
export const faqFor = (page: FaqItem["pages"][number]) => faq.filter((f) => f.pages.includes(page));
