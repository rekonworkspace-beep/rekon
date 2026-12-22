# AI search visibility (SEO, AEO and GEO)

Plain summary: the site is built so that search engines, answer engines and AI assistants can read it, quote it and name Rekon Workspace as the source. Most of that comes from ordinary good practice, not from special files.

## What actually moves the needle, in order

1. **The content is in the initial HTML and the crawlers are allowed in.** Every page is prerendered. View source shows headings, copy, prices, FAQ answers and JSON-LD. `robots.txt` allows search and retrieval crawlers explicitly.
2. **The entity is unambiguous and consistent.** One name (Rekon Workspace, alternate name Rekon Work Space), one address copied from the Google Business Profile, one price statement, one eligibility sentence, everywhere.
3. **Quotable, sourced facts.** The "at a glance" table, answer first paragraphs and question headings give engines clean units to lift.
4. **Third party mentions, a strong Google Business Profile and real reviews.** These live off the site. See "Off site work" below.
5. **Freshness.** Visible "Last reviewed" dates change only when the content is actually reviewed (`content/site.ts`, `reviewed`).

## What llms.txt is, and is not

`/llms.txt` and `/llms-full.txt` are generated from the same data as the visible copy. They are cheap insurance and a tidy machine readable summary. **Do not expect a lift from them.** Google's own AI search guidance (May 2026) says no special AI text files or markup are needed to appear in AI Overviews or AI Mode, and independent log studies found most llms.txt files are rarely or never fetched. Time spent on them is capped at what is already built.

## robots.txt

Generated from one array in `lib/robots.ts`.

* Search and retrieval crawlers are always allowed: Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, DuckAssistBot, Applebot.
* Training crawlers (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot, meta-externalagent) are allowed by default. Set `ALLOW_AI_TRAINING=false` to block only that group. Blocking Google-Extended does not affect Google Search or AI Overviews.
* A crawler with its own group does not inherit the `*` group, so `Disallow: /api/` is repeated inside every group.
* Preview deployments disallow everything and send `X-Robots-Tag: noindex`. Production indexes only when `SITE_ENV=production`.
* robots.txt is a request, not enforcement. Some user triggered fetchers may ignore it. That is acceptable here.

### Check nothing blocks the crawlers

In the Vercel dashboard, open Firewall and check the managed bot protection and AI bot rules. Leave them on **log** or **allow** for the crawlers above. Then run, against the live site:

```bash
BASE_URL=https://www.rekonworkspace.in npm run crawlers
```

It requests the home page, the FAQ text, the landing pages and llms.txt with each crawler's user agent and fails unless it gets a 200 with the full text.

## Counting AI crawler hits

Add a Vercel log drain (or use the Logs filter) and filter on the user agent tokens `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, `Perplexity-User`, `DuckAssistBot`, `GPTBot`, `ClaudeBot`. Count requests per week. A rise in `ChatGPT-User`, `Claude-User` and `Perplexity-User` means people are asking an assistant a question that fetches the page live.

## Measuring visibility monthly

Use `docs/ai-visibility-prompts.md`: 12 prompts, a results table, run monthly across ChatGPT search, Claude, Perplexity, Gemini and Google AI Mode.

In analytics, visits whose referrer is chatgpt.com, perplexity.ai, gemini.google.com, claude.ai, copilot.microsoft.com or duckduckgo.com are flagged `aiReferral` on every lead record (`lib/attribution.ts`).

## Structured data

One `@graph` per page, built in `lib/schema.ts`: Organization and LocalBusiness with stable ids, WebSite, WebPage, BreadcrumbList on inner pages, FAQPage (text identical to the visible text), Offer with UnitPriceSpecification on /pricing, BlogPosting on posts. There is deliberately **no AggregateRating or Review markup**: there are no real reviews yet, and Google excludes self serving review markup on a business's own pages.

`npm run gates` parses every block and checks required fields, `@id` resolution and FAQ text equality. **The Google Rich Results Test and the Schema Markup Validator still need a manual pass on the live URL**, because they cannot run in this environment. FAQ rich results are shown by Google only to a narrow set of sites, so expect no visual boost. The markup still gives other parsers a clean question and answer map.

## Off site work (the largest lever)

* Complete the Google Business Profile: exact name, address and phone as on the site, category, description, photos, hours, and a link to the booking page.
* Ask real clients for Google reviews (with the review request script in the Brand Guidelines).
* Claim Bing Places and Apple Business Connect, then add those URLs to `sameAs` through environment variables.
* Publish the three blog articles with sourced facts (see `docs/CONTENT.md`).
