import { facts } from "../facts";
import { site } from "../site";

const min = site.minSeats;

export const hsr = {
  h1: `Managed office space in HSR Layout for teams of ${min} seats and above`,
  answer: `Rekon Workspace is managed, ready to move in office space in HSR Layout 5th Sector, close to the Outer Ring Road, for teams of ${min} seats and above. Your team gets its own area, meeting rooms and a front desk and support team that runs the space. Prices start from ${facts.price.fromText} per seat per month.`,
  glanceHeading: "Rekon Workspace at a glance",
  glance: [
    { th: "Location", td: facts.address },
    { th: "Who it is for", td: `Small and medium sized teams of ${min} seats and above` },
    { th: "Price from", td: `${facts.price.fromText} per seat per month. Teams of ${min} seats and above receive a tailored quote.` },
    { th: "What is included", td: `${facts.included}. ${facts.includedConfirm}` },
    { th: "Agreement length", td: `${facts.agreement} ${facts.agreementConfirm}` },
    { th: "Not offered", td: facts.notOffered },
    { th: "How to visit", td: `${facts.visit}. ${facts.trialConfirm}` },
    { th: "Reply time", td: `${facts.replyPromise}. ${facts.replyConfirm}` },
  ],
  sections: [
    {
      id: "how-the-space-works",
      h2: "How does the space work day to day?",
      answer: `Your team works in its own area, with meeting rooms nearby and the internet already set up. The Rekon front desk and support team run the space, and housekeeping keeps it tidy. You plan the work, and we run the rest. There is no fit out for your team to manage.`,
      more: [
        `Rekon Workspace is built for teams of ${min} seats and above, not for individual desks. Each team gets proper space and the attention of the people who run it.`,
        "Larger or growing teams can ask for a custom plan with flexible terms. Tell us your team size today and where you expect to be in a year.",
      ],
    },
    {
      id: "getting-here",
      h2: "How do I get to Rekon Workspace in HSR Layout?",
      answer: `Rekon Workspace is in HSR Layout 5th Sector, opposite the Outer Ring Road, in Jakkasandra, Bengaluru 560102. The address is ${facts.address}. It is close to Silk Board, Agara and Koramangala, which suits teams whose people live nearby.`,
      more: [`Parking and travel times: ${facts.parkingConfirm}`],
    },
  ],
  nextHeading: "Ready to see the floor?",
  nextBody: "Book a tour and we will show you the team area and the meeting rooms.",
};
