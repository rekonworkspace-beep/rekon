# Assumptions and judgement calls

Every default taken where the brief or the source files left a gap or a conflict. Each can be reversed in one place.

## Conflicts between sources (open items A to H in the brief)

| # | Topic | Taken | Where to change |
|---|-------|-------|-----------------|
| A | Minimum team size | 50 seats and above (client request in the meeting; keyword plan offer filter says 50 to 200). Brand Guidelines v2.0 and the mockup say 100 and above, so the guidelines need a v2.1 note. | `content/site.ts` (`minSeats`, `maxSeatsStated`) |
| B | Address | Google Business Profile address. Confirmed as written by the site owner on 2 December 2026, so it is no longer a confirm token. The legal 7th Sector address is never printed. | `content/facts.ts` |
| C | Fonts | Inter Tight and Inter only, self hosted from the Fontsource packages (Latin subset, `font-display: swap`). | `app/fonts.ts` |
| D | Name | "Rekon Workspace" everywhere visible. "Rekon Work Space" only as `alternateName` and once in llms.txt. | `content/facts.ts` |
| E | Private suite card | Built from data, `visible: false`. | `content/plans.ts` |
| F | Capacity placeholders | Removed. `totalSeats` is optional in config and shown only when set. | `content/site.ts` |
| G | Hero headline | "One team. One roof." stays the H1. Keywords sit in the eyebrow, lead paragraph, title, description and H2s. | `content/pages/home.ts` |
| H | Domain, email, phone, coordinates, hours, GBP and social URLs | Environment variables or confirm tokens. Working host `https://rekonworkspace.com`. | `.env.example` |

## Further judgement calls

1. **Keyword Plan versus the brief's page list.** The real plan marks locality terms (Jayanagar 1,600, shared office Jayanagar 1,300, Koramangala 390, JP Nagar 260 and others) as P1. The brief defers locality pages to Phase 2 because they would be doorway pages without 600 words of real commute content. They are mapped to `phase2:<locality>` in `content/keyword-map.json`. The "no P1 keyword without a page" check accepts a mapped Phase 2 page and lists every deferred keyword in its output. Near me keywords map to `gbp` (the Google Business Profile, off site).
2. **Page copy is typed TypeScript** in `content/pages/*.ts`, not MDX, because landing page text interpolates facts. MDX is used for the blog, where prose is the point.
3. **Confirm token syntax** is `{{CONFIRM:label}}` or `{{CONFIRM:label|default value}}`. The default shows in preview with a visible flag and is never printed in production while the token remains.
4. **"Not offered" wording.** The brief requires day passes, hot desks and virtual offices to appear only in the answer that says they are not offered, yet it also prescribes the same negative in the minimum team size answer, the at a glance table and llms.txt. The content check allows those three terms only where a negation ("not", "no", "do not offer", a "Not offered" label) sits within the preceding 160 characters.
5. **Hero video autoplay.** The brief says both "muted, loop, preload none" and "never autoplaying". Implemented: no `autoplay` attribute, `preload="none"`, the poster is the LCP element, and playback starts after idle only when the visitor has not asked for reduced motion. The pause button always works. If the client prefers a click to play video, set `autoplayHero: false` in `content/site.ts`.
6. **Logo files.** Supplied: a navy icon, a white icon, the icon on navy and a white full logo, all raster. There is no SVG master and no navy full logo. A navy full logo was derived by recolouring the white one's alpha mask to #081830 (no tracing). A vector master from Brandoscopy should replace these. See `scripts/make-assets.ts`.
7. **Preview deployment.** Not created. Deploying and connecting a host needs the client's go ahead (section 18 of the brief).
8. **Rate limiting** is in memory per server instance, which is adequate for launch traffic. Move it to a shared store (Upstash or Vercel KV) if abuse appears.
9. **Owner name.** "Akhil Godavarthy" is not published. The About block exists but is hidden until `NEXT_PUBLIC_SHOW_FOUNDER=true` is set after written consent.
10. **Parking.** The fact sheet says "free parking" (confirm). "Free" is on the do not target list, so the site says only "parking" and only after confirmation.
11. **Brand Guidelines "Brand at a glance" says 100 seats and above, as does the page 3 positioning statement.** Followed the meeting (50+). Brandoscopy should revise the guide.
12. **Mockup label "Replies instantly, 24 hours a day"** in the chat header is dropped. "24 hour" is on the exclusion list and the chat is scripted, not instant human support.
13. **Competitor and trademark terms** in the Keyword Plan are not used anywhere in copy.
14. **GA4 and Clarity** are the only third party scripts. Both load after interaction or idle.

## Added during the build

15. **Home title tag.** The brief's table gives "Office Space for Teams of 50+ in HSR Layout | Rekon Workspace" and says it is 61 characters, but also says to keep titles at 50 to 60. Changed to "Office Space for 50+ Seats in HSR Layout | Rekon Workspace" (58). The automated length check enforces 50 to 60 for titles and 150 to 160 for descriptions. Three descriptions were extended by a few words to reach 150.
16. **Two FAQ answers lengthened.** "How long is the agreement?" (35 words) and "Where is Rekon Workspace and how do I get there?" (31 words) were under the brief's own 40 to 70 word rule. One sentence was added to each. The new sentences make no new factual claims ("tell us early" and "message us for directions").
17. **JavaScript budget.** Target under 100 KB gzipped on first load. Measured 148 KB on the home page, of which about 130 KB is the React and Next.js App Router runtime and about 14 KB is this site's code (the 39 KB noModule polyfill bundle is never downloaded by modern browsers and is excluded). The target is not reachable with Next.js App Router. Options if it matters: alias React to Preact, or move the three interactive blocks to a small island script. The gate warns at 100 KB and fails at 160 KB to catch regressions. Real world impact is nil: Lighthouse mobile reports performance 100, LCP 0.8 s, CLS 0.
18. **The hero poster as LCP.** With no film supplied there is no poster, so the hero panel renders the navy shape and Marigold line only. When `hero-poster.jpg` and `hero.mp4` are added the poster becomes the LCP element.
19. **Consent mechanics.** A notice above each submit button, with pressing submit as the consent action. The notice text and version are stored with the lead. A tick box can be added if the client's lawyer asks.
20. **Chat consent.** The scripted assistant asks "Is that all right?" and saves nothing unless the visitor chooses "Yes, that is fine".
21. **Chat header copy.** "Scripted questions, then a person follows up" replaces the mockup's "Replies instantly, 24 hours a day", which would claim something the team cannot keep.
22. **Image alt text for primary phrases.** The brief wants the primary phrase in one image alt. There are no photographs yet, so no page has a content image. `content/pages/home.ts` holds a ready alt string. Add alt text with the real photographs.
23. **Redirects.** www to apex is a permanent redirect in `next.config.ts` (HTTP 308, which search engines treat like 301). http to https is enforced by Vercel and HSTS. Pages use no trailing slash and Next redirects the other form permanently.
24. **Verification.** Google Search Console and Bing Webmaster Tools tags come from `GSC_VERIFICATION` and `BING_VERIFICATION`. DNS verification needs the domain, which has not been connected.
25. **Blog index** is noindex until a first article is published, and is not linked or in the sitemap until then.
26. **Dates.** The "Last reviewed" dates (1 December 2026) are the date this content was written and checked against the brief. The client has not yet reviewed it. Update them when they do.
27. **Markdown twins** (`<route>.md`) were skipped. The brief marks them optional.
28. **Fonts in the OG image.** The 1200 by 630 image is rendered with the Inter Display cut installed on the build machine, not Inter Tight, because the SVG renderer cannot read the Fontsource files. Re-render with Inter Tight once Brandoscopy supplies the master artwork.

## Added on 2 December 2026

29. **Header button** reads "Book a tour" (it was "Book a team trial") and tracks as `tour_cta_click`. The team trial banner in the plans section keeps "Book a team trial".
30. **"A peek inside" photos.** Four supplied 1080 by 1350 images are shown uncropped in `/public/instagram`, with alt text that describes what is visible. They are social post templates ("Rekon wants to share an office with you") over office photographs. The tiles are no longer links and the "@rekonworkspace on Instagram" link was removed from that section (the footer link stays). Please confirm the photographs show the real HSR Layout space. The brief says never to use stock photographs of people.
31. **Map.** The supplied map screenshot replaces the placeholder and links to Google Maps. If `NEXT_PUBLIC_MAPS_EMBED_URL` is set, the live embed is used instead. A screenshot of Google Maps normally needs Google's attribution, so the embed is the safer long term choice.
32. **Parking and travel times** placeholder removed from the "Find us" block. The same open item remains in the landing page "Getting here" section and in two FAQ answers.
33. **Testimonial** (Vedantu founder) is shown in full, about 40 words, over the Brand Guidelines' 25 word limit, on the site owner's instruction. Written consent and the claims in it (private cabins, rooftop lounge, parking, tea and coffee) still need the client's confirmation.
34. **FAQ flags removed.** The yellow `{{CONFIRM}}` flags (GST wording, inclusions list, term, trial day terms, reply promise, parking and travel times) were taken out of every FAQ answer on the site owner's instruction. Those facts are still unconfirmed, and the same items remain flagged in the "at a glance" table, the pricing page and the landing page, so preflight still lists them.
35. **External links** (WhatsApp, Google Maps, Instagram) open in a new tab with `rel="noopener noreferrer"`. `lib/links.ts` has the helper for new links.
36. **Hero buttons.** "See plans" is now a Marigold button next to the navy "Book a tour". The Brand Guidelines say one Marigold element per view, so keep an eye on that if more are added.
37. **Mobile pass.** Tighter section spacing, no fixed minimum card heights, a two column photo strip and 44 pixel tap targets on phones. Tested at 320, 375, 390 and 768 pixels.
38. **Chat assistant** is named "Reko", with the subtitle "Get your FAQs answered". The contact intro reads "Chat with Reko". The first chat message still reads "Hello, welcome to Rekon Workspace. How many seats is your team looking for?".
39. **Footer copyright** reads 2027 on the site owner's instruction.
40. **Map** replaced by the supplied illustrated street map (`public/media/map-hsr-layout-illustrated.png`). It still links to Google Maps for directions.
41. **Social icons.** The footer shows Instagram, Facebook and X icons (white circles made from the supplied black icons) linked to the three URLs the site owner gave, opening in a new tab. The Instagram link is `instagram.com/rekon.workspace`, which differs from the handle `@rekonworkspace` in the Brand Guidelines. Please confirm which is the real account. All three URLs are in the schema `sameAs` list.
42. **Blogs page and menu.** `/blog` is now the Blogs page, linked as "Blogs" in the header, mobile menu and footer. It lists the 52 topics from the client's calendar, grouped by month, with the "Week commencing" date shown as the date. Only entries dated on or before 7 December 2026 appear (23 of 52), controlled by `blogPublishedThrough` in `content/site.ts`. No author is named anywhere (the byline and the schema author were removed from the post template too). Internal columns of the workbook (keywords, searches, facts to source, status) are not published.
43. **No articles exist yet.** Every calendar status is "Not started". Entries show "Article in preparation" and link to a page only when a published post with the same file name exists in `content/blog`. The three launch stubs match weeks 1, 3 and 4 and remain drafts. Writing the articles needs sourced facts (see `docs/CONTENT.md`).
44. **Search indexing of /blog.** Until a first article is published the page carries noindex, so a list of unwritten titles does not compete with the real pages. It is visible to everyone and in the menu. The same rule is in `app/blog/page.tsx`.
45. **Topic labels.** The workbook's internal cluster names (for example "Lead magnet" and "Cost refresh") are mapped to nine plain topic names by `scripts/build-blog-calendar.py`.
46. **Blogs page heading and intro** were removed on the site owner's instruction. A screen reader only H1 "Blogs" stays so the page keeps one proper heading.
47. **23 articles written** (weeks 1 to 23, dated 6 July to 7 December 2026, matching the calendar). Each has a 40 to 60 word answer, key takeaways, question style headings, a comparison or planning table where useful, three FAQs, related links and a Book a tour block. The hidden weeks 24 to 52 are not written. Articles are 700 to 1,000 words. `npm run gates` enforces length, no author, no banned words, no dashes, no percentages and no price figure other than the starting price in the fact sheet.
48. **No market statistics.** The brief forbids figures from memory and no sourced data was supplied, so the articles are methods, checklists and worked sheets, not market surveys. "How much does office space cost for 50 seats in Bangalore?" explains what decides the cost and shows how to build a comparison, and gives Rekon's own starting price, but quotes no market range. Add sourced ranges later only with a dated, linked source.
49. **Rekon facts used** are only those in the fact sheet. Items still unconfirmed by the client (inclusions list, GST, trial day terms, agreement term wording) are phrased as "ask for it in writing" rather than stated as final, and tax questions are sent to the reader's accountant. The agreement article says it is not legal advice.
50. **Dates are backdated** to the calendar on the site owner's instruction, although the articles were written in December 2026. "Published" and "Updated" show the calendar date.
51. **Indexing of /blog** is now on in production, because published articles exist. In preview and development it stays noindex with the rest of the site.
52. **Markdown tables** in articles are enabled with `remark-gfm` and scroll sideways on narrow screens.
53. **Article links** to other articles are checked by the gates: a link to an unpublished article fails the build.
54. **Team trial banner removed** from the plans section on the site owner's instruction, together with its copy, styling and `team_trial_click` event. The trial day is still mentioned in the FAQ, the "at a glance" table and the articles.
55. **Trial day mentions removed** from the FAQ ("Can we visit before we decide?"), the "How to visit" row of the at a glance table, llms.txt and the Rekon paragraph of every article. The one article whose topic is a trial day (week 22, in the client's calendar) still discusses trial days as general advice, with no Rekon offer in it. Retitle or unpublish it if the client wants the subject gone entirely.
56. **Updated dates removed** from the article pages and the article structured data. Only the published date is shown. `dateUpdated` stays in each article's front matter and drives the sitemap lastmod.
57. **Trial day article unpublished** (kept as `draft: true`, so it can be restored) and the "Private office space for rent" article now holds its slot, dated 30 November 2026. The calendar file was then edited by hand.
58. **Four new articles** for the weeks of 7, 14, 21 and 28 December 2026, built from the Google Business Profile searches: office space for rent in HSR Layout (7 Dec), finding Rekon Workspace by address and landmarks (14 Dec, from branded address searches), coworking near you (21 Dec) and a first week plan for a ready to move in office (28 Dec). They replace the calendar's original weeks 23 to 26 topics. "Cheap office space near me" was not used because "cheap" is on the Keyword Plan's exclusion list.
59. **Publishing cut off moved** to 28 December 2026 (`blogPublishedThrough`), so 26 of 52 topics show. The 28 December article is dated a week after it was written, on the site owner's instruction.
60. **Landmarks in the "How to find Rekon Workspace" article** (UIDAI Aadhaar Seva Kendra, 12th and 13th Main Road, the 14th Cross Road, an Empire Restaurant, Agara Lake Trail) come from the illustrated map the site owner supplied. They are described as a guide only. Please confirm them on the ground.
