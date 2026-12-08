# Editing content

For a non developer. Everything the site says comes from files in `content/`. Change a file, commit, and the site rebuilds.

| To change | Edit |
|-----------|------|
| The starting price | `content/facts.ts`, the `priceFrom` number at the top |
| The minimum team size (50 today) | `content/site.ts`, `minSeats`. Every page, form option, schema block and llms.txt follows |
| An FAQ question or answer | `content/faq.ts`. Keep answers at 40 to 70 words. The first sentence must answer the question |
| Plan cards, or to show the private suite | `content/plans.ts`, set `visible: true` on the card |
| The address, phone, email, WhatsApp number | Environment variables (see `.env.example`) and `content/facts.ts` |
| Home page words | `content/pages/home.ts` |
| Hero video | Put `hero.mp4`, optional `hero.webm`, `hero-poster.jpg` and `hero-captions.vtt` in `public/media/` |
| A photo | Put it in `public/` and reference it with real alt text describing the scene |
| Instagram strip | Four images in `public/instagram/` plus their alt text in `content/instagram.ts` |
| WhatsApp QR | `public/media/whatsapp-qr.png` |
| "Last reviewed" dates | `content/site.ts`, `reviewed`. Change a date only when you have really reviewed that content |

## Open items

Facts the client has not confirmed are written as `{{CONFIRM:label}}`. In preview they show highlighted. They must be replaced with the confirmed text before launch. `npm run preflight` lists them, and fails a production build while any remain.

## Writing rules

British English. No em dashes, en dashes or hyphens used as dashes. Sentence case. No cheap, affordable, best, free, day pass, hot desk or virtual office as a claim. No competitor names. No numbers the fact sheet does not hold. `npm run gates` enforces most of this.

## Blog

Posts are MDX files in `content/blog/`. Weeks 1 to 23 of the client calendar are written and published. To publish the next week: write the MDX file named after its slug in `content/blog-calendar.ts`, then move `blogPublishedThrough` in `content/site.ts` forward. The gates check each article. A post with `draft: true` is not built, not in the sitemap, not in llms.txt and not in the menu. The three launch posts are draft stubs with a full brief in the frontmatter (`brief:`). **Finish them with the seo-aeo-geo-blog-writer workflow**, which must supply current, linked sources for every market figure. Do not write market statistics from memory. Then set `draft: false`, add a 40 to 60 word `answer`, `keyTakeaways`, a `faq` list, and the dates.

Previewing drafts: `SHOW_DRAFTS=true npm run dev` (ignored in production, drafts carry noindex).

## Phase 2 (data model only, not built)

Locality pages (Jayanagar, Koramangala, Electronic City, BTM, Bellandur, Marathahalli, Sarjapur, JP Nagar), a multi location slider, testimonials with written consent, a team photo gallery, and a virtual office page. Locality pages are worth building only if each can carry at least 600 words of unique, useful content such as real commute information. Otherwise they are doorway pages and will hurt the site. Locality keywords are already mapped to `phase2:<locality>` in `content/keyword-map.json`. `content/locations.ts` is an array so more locations drop in.
