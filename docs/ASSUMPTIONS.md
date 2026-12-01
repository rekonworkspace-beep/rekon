# Assumptions and judgement calls

Every default taken where the brief or the source files left a gap or a conflict. Each can be reversed in one place.

## Conflicts between sources (open items A to H in the brief)

| # | Topic | Taken | Where to change |
|---|-------|-------|-----------------|
| A | Minimum team size | 50 seats and above (client request in the meeting; keyword plan offer filter says 50 to 200). Brand Guidelines v2.0 and the mockup say 100 and above, so the guidelines need a v2.1 note. | `content/site.ts` (`minSeats`, `maxSeatsStated`) |
| B | Address | Google Business Profile address, wrapped as a confirm token. The legal 7th Sector address is never printed. | `content/facts.ts` |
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
