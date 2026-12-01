# Rekon Workspace website: build plan

Status: living document. Written 1 December 2026 after reading every file in `/brief`.

## Source of truth and authority

1. Section order and measurements: `brief/Template-C-Hybrid.dc.html` (read as a spec, no markup copied).
2. Colour, type, components, voice: Brand Guidelines v2.0 (30 November 2026).
3. Commercial decisions: meeting notes of 11 November 2026.
4. Search targeting: Keyword Plan (target and excluded sheets).
5. Everything else: the build brief, then judgement. Every judgement call is in `docs/ASSUMPTIONS.md`.

## Architecture

Next.js App Router, TypeScript, fully static. Every page prerenders to complete HTML. No core text depends on client JavaScript.

```
app/
  layout.tsx              fonts (self hosted), skip link, header, footer, analytics, base JSON-LD
  page.tsx                home: hero, plan finder, why, plans, FAQ, contact, find us, Instagram strip
  office-space-hsr-layout/page.tsx
  pricing/page.tsx
  blog/page.tsx, blog/[slug]/page.tsx, blog/rss.xml/route.ts
  privacy/page.tsx, not-found.tsx
  api/lead/route.ts       POST lead endpoint (Node runtime)
  robots.ts, sitemap.ts, manifest.ts
  llms.txt/route.ts, llms-full.txt/route.ts
components/               Header, MobileMenu*, Footer, Hero, HeroVideo*, PlanFinder*, Plans, Why,
                          FaqSection, Contact, ChatAssistant*, LeadForm*, LocationBlock, InstagramStrip,
                          AssetSlot, RekonTag, Breadcrumbs, JsonLd, Analytics*      (* = client component)
content/
  site.ts                 one place for minSeats, maxSeatsStated, totalSeats, domain, env switches
  confirm.ts              {{CONFIRM:label|value}} tokens and resolvers
  facts.ts                the fact sheet, the only source of facts
  faq.ts                  all FAQ items (home, pricing, landing page) and the reviewed date
  plans.ts                plan cards (private suite visible:false)
  locations.ts            locations array (slider ready)
  pages/*.ts              typed page copy for the landing pages and privacy notice
  keyword-map.json        every P1 and P2 non branded keyword mapped to one page
  blog/*.mdx              posts (three drafts)
lib/
  schema.ts               JSON-LD builders (one @graph per page)
  seo.ts                  metadata helpers, titles, descriptions
  llms.ts                 llms.txt and llms-full.txt generators
  robots.ts               crawler groups from one array
  lead/                   zod schema, handler, rate limit, phone normaliser, webhook forwarder
  chat/                   ChatEngine interface and the scripted engine
  analytics.ts            event helpers, UTM cookie, AI referral classifier
scripts/                  make-assets, preflight, contrast, check-content, check-built, indexnow, check-crawlers.sh
tests/                    vitest unit tests; e2e/ for Playwright smoke tests
docs/                     PLAN, ASSUMPTIONS, CONTENT, AI-VISIBILITY, TRACKING, LEAD-PAYLOAD, ai-visibility-prompts
```

## Data model

* `facts.ts` exports one typed object. Visible copy, JSON-LD, llms.txt and the at a glance table are all generated from it.
* Unconfirmed facts are written as `{{CONFIRM:label|value}}` (value is optional). In development and preview the value shows with a visible flag. In production the raw token is left in the output so `npm run preflight` fails.
* `faq.ts` items: `slug, question, answer, confirm[], pages[]`. Visible `<details>` and FAQPage JSON-LD read the same string through one `plainText()` function.
* `plans.ts` items carry `visible`. The grid reflows with two or three cards.
* `locations.ts` is an array; the map block renders `locations[0]` and a `LocationSlider` shape is typed for later.

## Quality gates

`preflight` (placeholders), `contrast` (token pairs), `check-content` (dashes, banned words, meta lengths, keyword map, exclusions), `check-built` (JSON-LD validity and FAQ equality, JS budget, one H1, canonicals), `check-crawlers.sh` (user agents), Playwright smoke (forms with a mocked webhook) and axe, Lighthouse CI.

## Phase 2 (data model only)

Locality pages, multi location slider, testimonials with consent, gallery, virtual office page. Not built. Locality keywords are mapped to `phase2:<locality>` in `keyword-map.json`.
