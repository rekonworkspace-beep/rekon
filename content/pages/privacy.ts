import { confirm } from "../confirm";
import { facts } from "../facts";
import { site } from "../site";

export const consentVersion = "2026-12-01";

export const privacy = {
  h1: "Privacy notice",
  intro: `This notice explains what ${site.name} collects through this website, why, who sees it and how long we keep it. It is written to follow India's Digital Personal Data Protection Act, 2023.`,
  operator: `This website is run by ${confirm("legal entity name")}, trading as ${site.name}.`,
  sections: [
    {
      h2: "What we collect",
      body: [
        "When you use a form or our scripted assistant we collect your name, WhatsApp number, team size, preferred tour date and any note you write.",
        "We also record the page you were on, the time, the campaign tags in the link you used (UTM tags), the site that referred you, whether the visit came from an AI assistant, and a device type (mobile, tablet or desktop).",
        "When you tap a WhatsApp, phone, email or tour button we record that a tap happened. We do not record your number from the tap.",
      ],
    },
    {
      h2: "Why we collect it",
      body: [
        "To reply to your enquiry, arrange your tour and send you a quote. We do not use your details for anything else without asking you first.",
      ],
    },
    {
      h2: "Who sees it",
      body: [
        "Your details go to the Rekon Workspace sales team through a private tracking sheet and CRM, so that your enquiry is not lost. Our website and automation providers handle the data only to deliver it to us.",
        "If you choose to continue on WhatsApp, that conversation is handled under WhatsApp's own terms and privacy policy.",
        "We do not sell your details.",
      ],
    },
    {
      h2: "Analytics",
      body: [
        "We use Google Analytics to count visits and button taps. We send it no name, no number and no message. It sets cookies in your browser. You can block them in your browser settings.",
        "We keep a small first party cookie for 30 days that stores the campaign tags of the link you arrived from, so that we can tell which channel an enquiry came from.",
      ],
    },
    {
      h2: "How long we keep it",
      body: [`We keep enquiry details for ${confirm("retention period")} after your last contact with us, then delete them.`],
    },
    {
      h2: "Your rights and how to ask",
      body: [
        "You can ask us to show you the details we hold, correct them, delete them or stop using them. You can withdraw your consent at any time. Withdrawing does not affect what we did before.",
        `Write to ${facts.email} with the name and WhatsApp number you used, and we will respond. If we do not resolve your concern you may complain to the Data Protection Board of India.`,
      ],
    },
  ],
};
