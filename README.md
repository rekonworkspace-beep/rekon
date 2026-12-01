# Rekon Workspace website

Managed office space for teams of 50 seats and above in HSR Layout, Bengaluru. Next.js (App Router), TypeScript, fully static pages, hosted on Vercel.

## Run it

```bash
npm install
cp .env.example .env.local     # then fill in what you have
npm run dev                    # http://localhost:3000
```

## Build and check it

```bash
npm run build                  # derives logos and icons, then builds every page
npm run preflight              # lists unfinished client facts and placeholders
npm run gates                  # unit tests, contrast, content rules, built output checks
npm run test:e2e               # browser tests for the forms, chat, FAQ and accessibility
```

`SITE_ENV` decides what the site is allowed to do:

| SITE_ENV | Indexing | Unfinished facts and placeholders |
|----------|----------|-----------------------------------|
| `development` (default) and `preview` | Blocked (robots.txt and noindex) | Shown, flagged in yellow |
| `production` | Allowed | `npm run preflight` fails the release |

Set `SITE_ENV=production` only on the live Vercel environment. Run `SITE_ENV=production npm run preflight` before launch. It must print "Clean".

## Change something (up to four hours a month of updates)

See `docs/CONTENT.md`. The short version:

* **A price, an offer or a team size:** `content/facts.ts` (price) and `content/site.ts` (`minSeats`).
* **An FAQ answer:** `content/faq.ts`.
* **A photo or the hero video:** drop the file in `public/` as described in `docs/CONTENT.md`. Placeholder boxes disappear in production on their own.
* **The phone, email, WhatsApp number:** environment variables in Vercel (see `.env.example`).

After a change, run `npm run gates`. If it passes, commit and push. Vercel builds a preview link for every branch.

## Where things are

```
app/          pages, API route, robots, sitemap, llms.txt
components/   building blocks
content/      every word, price and FAQ (the single source of truth)
lib/          schema, SEO, lead handling, chat
scripts/      preflight, contrast, content and built output checks, crawler check, IndexNow
tests/        unit tests and Playwright tests
docs/         PLAN, ASSUMPTIONS, CONTENT, AI-VISIBILITY, TRACKING, LEAD-PAYLOAD
brief/        the source files this was built from
```

## Documents

* `docs/ASSUMPTIONS.md` every judgement call, and where to reverse it
* `docs/AI-VISIBILITY.md` SEO, AEO and GEO, robots.txt, llms.txt, measurement
* `docs/TRACKING.md` analytics events
* `docs/LEAD-PAYLOAD.md` the lead record, the Google Sheet header and the Make webhook
