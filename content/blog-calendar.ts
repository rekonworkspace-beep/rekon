// Blog calendar, July 2026 to June 2027. First generated from the client workbook, then edited by hand on 21 December 2026:
// week 22 now holds the private office space article, and weeks 23 to 26 are new articles written from Google Business Profile searches.
// Do not re-run scripts/build-blog-calendar.py over this file.
// `date` is the "Week commencing" date. No author is named anywhere. An entry links to its article only
// when a published (draft: false) post with the same slug exists in content/blog.
export type CalendarEntry = {
  week: number;
  date: string;
  title: string;
  slug: string;
  topic: string;
  /** Landing page the article supports, used for the "Related" link. */
  supports: string;
};

export const blogCalendar: CalendarEntry[] = [
  {
    "week": 1,
    "date": "2026-07-06",
    "title": "How to choose managed office space for a team of 50 to 200 seats in Bangalore",
    "slug": "choose-managed-office-space-50-200-seats",
    "topic": "Guides",
    "supports": "/"
  },
  {
    "week": 2,
    "date": "2026-07-13",
    "title": "What is a managed office space, and who is it for?",
    "slug": "what-is-a-managed-office-space-and-who-is-it-for",
    "topic": "Explainers",
    "supports": "/"
  },
  {
    "week": 3,
    "date": "2026-07-20",
    "title": "Managed office, coworking or a traditional lease: what a 100 person team should compare",
    "slug": "managed-office-coworking-or-lease",
    "topic": "Comparisons",
    "supports": "/pricing"
  },
  {
    "week": 4,
    "date": "2026-07-27",
    "title": "How much does office space cost for 50 seats in Bangalore?",
    "slug": "office-space-cost-50-seats-bangalore",
    "topic": "Costs and pricing",
    "supports": "/pricing"
  },
  {
    "week": 5,
    "date": "2026-08-03",
    "title": "Office space in HSR Layout: a guide for teams of 50 seats and above",
    "slug": "office-space-in-hsr-layout-a-guide-for-teams-of-50-seats-and-above",
    "topic": "HSR Layout and nearby",
    "supports": "/office-space-hsr-layout"
  },
  {
    "week": 6,
    "date": "2026-08-10",
    "title": "Coworking space in HSR Layout: what a whole team should ask before visiting",
    "slug": "coworking-space-in-hsr-layout-what-a-whole-team-should-ask-before-visiting",
    "topic": "HSR Layout and nearby",
    "supports": "/office-space-hsr-layout"
  },
  {
    "week": 7,
    "date": "2026-08-17",
    "title": "Ready to move in office space: what ready should actually mean",
    "slug": "ready-to-move-in-office-space-what-ready-should-actually-mean",
    "topic": "Checklists and process",
    "supports": "/"
  },
  {
    "week": 8,
    "date": "2026-08-24",
    "title": "Renting office space on the Outer Ring Road: what to check first",
    "slug": "renting-office-space-on-the-outer-ring-road-what-to-check-first",
    "topic": "HSR Layout and nearby",
    "supports": "/office-space-hsr-layout"
  },
  {
    "week": 9,
    "date": "2026-08-31",
    "title": "Coworking space in Bangalore: a plain guide for company founders",
    "slug": "coworking-space-in-bangalore-a-plain-guide-for-company-founders",
    "topic": "Guides",
    "supports": "/"
  },
  {
    "week": 10,
    "date": "2026-09-07",
    "title": "Managed office space in HSR Layout: what is included and what to ask",
    "slug": "managed-office-space-in-hsr-layout-what-is-included-and-what-to-ask",
    "topic": "HSR Layout and nearby",
    "supports": "/office-space-hsr-layout"
  },
  {
    "week": 11,
    "date": "2026-09-14",
    "title": "Per seat pricing explained: why a starting price is not the final price",
    "slug": "per-seat-pricing-explained-why-a-starting-price-is-not-the-final-price",
    "topic": "Costs and pricing",
    "supports": "/pricing"
  },
  {
    "week": 12,
    "date": "2026-09-21",
    "title": "How to find the right workspace near you when 'near me' is not enough",
    "slug": "how-to-find-the-right-workspace-near-you-when-near-me-is-not-enough",
    "topic": "HSR Layout and nearby",
    "supports": "/office-space-hsr-layout"
  },
  {
    "week": 13,
    "date": "2026-09-28",
    "title": "Workspace in Bangalore: choosing a base your whole team will use",
    "slug": "workspace-in-bangalore-choosing-a-base-your-whole-team-will-use",
    "topic": "Guides",
    "supports": "/"
  },
  {
    "week": 14,
    "date": "2026-10-05",
    "title": "Rent an entire office in HSR Layout: how it works for a team",
    "slug": "rent-an-entire-office-in-hsr-layout-how-it-works-for-a-team",
    "topic": "HSR Layout and nearby",
    "supports": "/office-space-hsr-layout"
  },
  {
    "week": 15,
    "date": "2026-10-12",
    "title": "Questions to ask on an office tour: a checklist for teams",
    "slug": "questions-to-ask-on-an-office-tour-a-checklist-for-teams",
    "topic": "Checklists and process",
    "supports": "/#faq"
  },
  {
    "week": 16,
    "date": "2026-10-19",
    "title": "What does a monthly office cost include? Internet, meeting rooms, housekeeping and support",
    "slug": "what-does-a-monthly-office-cost-include-internet-meeting-rooms-housekeeping-and-support",
    "topic": "Costs and pricing",
    "supports": "/pricing"
  },
  {
    "week": 17,
    "date": "2026-10-26",
    "title": "Office space for lease in Bangalore: what a 12 to 36 month team agreement involves",
    "slug": "office-space-for-lease-in-bangalore-what-a-12-to-36-month-team-agreement-involves",
    "topic": "Agreements and terms",
    "supports": "/pricing"
  },
  {
    "week": 18,
    "date": "2026-11-02",
    "title": "The costs teams forget when comparing office space",
    "slug": "the-costs-teams-forget-when-comparing-office-space",
    "topic": "Costs and pricing",
    "supports": "/pricing"
  },
  {
    "week": 19,
    "date": "2026-11-09",
    "title": "Plug and play office space in Bangalore: how to move 100 people in 30 days",
    "slug": "plug-and-play-office-space-in-bangalore-how-to-move-100-people-in-30-days",
    "topic": "Checklists and process",
    "supports": "/"
  },
  {
    "week": 20,
    "date": "2026-11-16",
    "title": "Office space near Silk Board: what teams should weigh about the commute",
    "slug": "office-space-near-silk-board-what-teams-should-weigh-about-the-commute",
    "topic": "HSR Layout and nearby",
    "supports": "/office-space-hsr-layout"
  },
  {
    "week": 21,
    "date": "2026-11-23",
    "title": "How many seats does a hybrid team of 100 need?",
    "slug": "how-many-seats-does-a-hybrid-team-of-100-need",
    "topic": "Planning for growth",
    "supports": "/#faq"
  },
  {
    "week": 22,
    "date": "2026-11-30",
    "title": "Private office space for rent: what teams of 50 seats and above should expect",
    "slug": "private-office-space-for-rent-what-teams-of-50-seats-and-above-should-expect",
    "topic": "Guides",
    "supports": "/"
  },
  {
    "week": 23,
    "date": "2026-12-07",
    "title": "Office space for rent in HSR Layout: a renter's checklist from search to signature",
    "slug": "office-space-for-rent-in-hsr-layout-a-renters-checklist-from-search-to-signature",
    "topic": "HSR Layout and nearby",
    "supports": "/office-space-hsr-layout"
  },
  {
    "week": 24,
    "date": "2026-12-14",
    "title": "How to find Rekon Workspace: address, landmarks and arrival tips on the Outer Ring Road",
    "slug": "how-to-find-rekon-workspace-address-landmarks-and-arrival-tips-on-the-outer-ring-road",
    "topic": "HSR Layout and nearby",
    "supports": "/office-space-hsr-layout"
  },
  {
    "week": 25,
    "date": "2026-12-21",
    "title": "Coworking space near you: how to tell a shared floor from a space your team can call its own",
    "slug": "coworking-space-near-you-how-to-tell-a-shared-floor-from-a-space-your-team-can-call-its-own",
    "topic": "Guides",
    "supports": "/"
  },
  {
    "week": 26,
    "date": "2026-12-28",
    "title": "Ready to move in office space in HSR Layout: a settling in plan for your first week",
    "slug": "ready-to-move-in-office-space-in-hsr-layout-a-settling-in-plan-for-your-first-week",
    "topic": "Checklists and process",
    "supports": "/office-space-hsr-layout"
  },
  {
    "week": 27,
    "date": "2027-01-04",
    "title": "Office space for startups in HSR Layout: when to move from a few desks to a floor",
    "slug": "office-space-for-startups-in-hsr-layout-when-to-move-from-a-few-desks-to-a-floor",
    "topic": "HSR Layout and nearby",
    "supports": "/office-space-hsr-layout"
  },
  {
    "week": 28,
    "date": "2027-01-11",
    "title": "Planning office space before the new financial year",
    "slug": "planning-office-space-before-the-new-financial-year",
    "topic": "Planning for growth",
    "supports": "/"
  },
  {
    "week": 29,
    "date": "2027-01-18",
    "title": "From 50 to 200 seats: how to plan space for a growing team",
    "slug": "from-50-to-200-seats-how-to-plan-space-for-a-growing-team",
    "topic": "Planning for growth",
    "supports": "/#faq"
  },
  {
    "week": 30,
    "date": "2027-01-25",
    "title": "Coworking space in Jayanagar: how teams based there should compare options",
    "slug": "coworking-space-in-jayanagar-how-teams-based-there-should-compare-options",
    "topic": "HSR Layout and nearby",
    "supports": "/office-space-hsr-layout"
  },
  {
    "week": 31,
    "date": "2027-02-01",
    "title": "Coworking space in Koramangala: how teams based there should compare options",
    "slug": "coworking-space-in-koramangala-how-teams-based-there-should-compare-options",
    "topic": "HSR Layout and nearby",
    "supports": "/office-space-hsr-layout"
  },
  {
    "week": 32,
    "date": "2027-02-08",
    "title": "Co working space in JP Nagar: how teams based there should compare options",
    "slug": "co-working-space-in-jp-nagar-how-teams-based-there-should-compare-options",
    "topic": "HSR Layout and nearby",
    "supports": "/office-space-hsr-layout"
  },
  {
    "week": 33,
    "date": "2027-02-15",
    "title": "Coworking space in BTM Layout: how teams based there should compare options",
    "slug": "coworking-space-in-btm-layout-how-teams-based-there-should-compare-options",
    "topic": "HSR Layout and nearby",
    "supports": "/office-space-hsr-layout"
  },
  {
    "week": 34,
    "date": "2027-02-22",
    "title": "Shared office space in Electronic City: what teams should consider before moving",
    "slug": "shared-office-space-in-electronic-city-what-teams-should-consider-before-moving",
    "topic": "HSR Layout and nearby",
    "supports": "/office-space-hsr-layout"
  },
  {
    "week": 35,
    "date": "2027-03-01",
    "title": "Coworking space in Marathahalli and Bellandur: a guide for teams on the east side",
    "slug": "coworking-space-in-marathahalli-and-bellandur-a-guide-for-teams-on-the-east-side",
    "topic": "HSR Layout and nearby",
    "supports": "/office-space-hsr-layout"
  },
  {
    "week": 36,
    "date": "2027-03-08",
    "title": "Office space near ITI Layout and Agara: what to weigh for your team",
    "slug": "office-space-near-iti-layout-and-agara-what-to-weigh-for-your-team",
    "topic": "HSR Layout and nearby",
    "supports": "/office-space-hsr-layout"
  },
  {
    "week": 37,
    "date": "2027-03-15",
    "title": "What a fit out costs, and what a managed office lets you skip",
    "slug": "what-a-fit-out-costs-and-what-a-managed-office-lets-you-skip",
    "topic": "Costs and pricing",
    "supports": "/pricing"
  },
  {
    "week": 38,
    "date": "2027-03-22",
    "title": "Serviced office space in Bangalore explained",
    "slug": "serviced-office-space-in-bangalore-explained",
    "topic": "Explainers",
    "supports": "/"
  },
  {
    "week": 39,
    "date": "2027-03-29",
    "title": "Lock in, notice period and deposit: lease terms to agree before you sign",
    "slug": "lock-in-notice-period-and-deposit-lease-terms-to-agree-before-you-sign",
    "topic": "Agreements and terms",
    "supports": "/pricing"
  },
  {
    "week": 40,
    "date": "2027-04-05",
    "title": "GST and office rent: what to check with your accountant",
    "slug": "gst-and-office-rent-what-to-check-with-your-accountant",
    "topic": "Agreements and terms",
    "supports": "/pricing"
  },
  {
    "week": 41,
    "date": "2027-04-12",
    "title": "How to shortlist top coworking spaces in Bangalore: a scoring sheet",
    "slug": "how-to-shortlist-top-coworking-spaces-in-bangalore-a-scoring-sheet",
    "topic": "Guides",
    "supports": "/"
  },
  {
    "week": 42,
    "date": "2027-04-19",
    "title": "Ten questions to ask any coworking company before you sign",
    "slug": "ten-questions-to-ask-any-coworking-company-before-you-sign",
    "topic": "Checklists and process",
    "supports": "/#faq"
  },
  {
    "week": 43,
    "date": "2027-04-26",
    "title": "How to compare office space quotes line by line",
    "slug": "how-to-compare-office-space-quotes-line-by-line",
    "topic": "Costs and pricing",
    "supports": "/pricing"
  },
  {
    "week": 44,
    "date": "2027-05-03",
    "title": "Office space terms explained for first time buyers",
    "slug": "office-space-terms-explained-for-first-time-buyers",
    "topic": "Explainers",
    "supports": "/#faq"
  },
  {
    "week": 45,
    "date": "2027-05-10",
    "title": "Ready to move office space in HSR Layout: your questions answered",
    "slug": "ready-to-move-office-space-in-hsr-layout-your-questions-answered",
    "topic": "HSR Layout and nearby",
    "supports": "/office-space-hsr-layout"
  },
  {
    "week": 46,
    "date": "2027-05-17",
    "title": "Managed office space on the Outer Ring Road: what teams gain and what to ask",
    "slug": "managed-office-space-on-the-outer-ring-road-what-teams-gain-and-what-to-ask",
    "topic": "HSR Layout and nearby",
    "supports": "/office-space-hsr-layout"
  },
  {
    "week": 47,
    "date": "2027-05-24",
    "title": "Why teams choose HSR Layout: location, people and the daily commute",
    "slug": "why-teams-choose-hsr-layout-location-people-and-the-daily-commute",
    "topic": "HSR Layout and nearby",
    "supports": "/office-space-hsr-layout"
  },
  {
    "week": 48,
    "date": "2027-05-31",
    "title": "Ready to move office space on the Outer Ring Road: a handover checklist",
    "slug": "ready-to-move-office-space-on-the-outer-ring-road-a-handover-checklist",
    "topic": "Checklists and process",
    "supports": "/"
  },
  {
    "week": 49,
    "date": "2027-06-07",
    "title": "Coworking space in Bengaluru: a decision guide for operations heads",
    "slug": "coworking-space-in-bengaluru-a-decision-guide-for-operations-heads",
    "topic": "Guides",
    "supports": "/"
  },
  {
    "week": 50,
    "date": "2027-06-14",
    "title": "Coworks in Bangalore: what the term covers and where it stops",
    "slug": "coworks-in-bangalore-what-the-term-covers-and-where-it-stops",
    "topic": "Explainers",
    "supports": "/"
  },
  {
    "week": 51,
    "date": "2027-06-21",
    "title": "Office space costs in Bangalore: a mid 2027 update",
    "slug": "office-space-costs-in-bangalore-a-mid-2027-update",
    "topic": "Costs and pricing",
    "supports": "/pricing"
  },
  {
    "week": 52,
    "date": "2027-06-28",
    "title": "A year of questions: what teams asked about office space",
    "slug": "a-year-of-questions-what-teams-asked-about-office-space",
    "topic": "Insights",
    "supports": "/#faq"
  }
];

export const blogTopics = Array.from(new Set(blogCalendar.map((e) => e.topic)));
