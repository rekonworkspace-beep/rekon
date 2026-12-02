# Analytics and conversion tracking

GA4 loads through `NEXT_PUBLIC_GA_ID`, lazily (`strategy="lazyOnload"`), so it never competes with the largest contentful paint. Microsoft Clarity is optional behind `NEXT_PUBLIC_CLARITY_ID`. These are the only third party scripts. **No personal data is ever sent to GA4 or Clarity**: events carry a source, a location or a slug only. Names and numbers go only to our own `/api/lead` endpoint.

## Event dictionary

| Event | Fires when | Parameters |
|-------|-----------|------------|
| `generate_lead` | A form or the chat completes successfully. **Mark as the key event in GA4.** | `source` |
| `plan_finder_submit` | The plan finder band is submitted | `source` |
| `callback_submit` | The call back form is submitted | `source` |
| `pricing_submit` | The quote form on /pricing is submitted | `source` |
| `chatbot_start` | A visitor sends the first chat reply | none |
| `chatbot_complete` | The chat conversation is saved | none |
| `whatsapp_click` | Any WhatsApp link is clicked | `location` |
| `phone_click` | The phone link is clicked | `location` |
| `email_click` | The email link is clicked | `location` |
| `tour_cta_click` | A "Book a tour" button is clicked | `location` |
| `team_trial_click` | A "Book a team trial" button is clicked | `location` |
| `faq_open` | A FAQ item is opened | `slug` |
| `video_play` | The hero video starts | `trigger` (auto or button) |
| `outbound_instagram_click` | The Instagram icon is clicked | `location` |
| `outbound_social_click` | The Facebook or X icon is clicked | `location` (facebook or x) |
| `scroll_75` | The visitor scrolls past 75 percent of a page | none |

Click events are delegated from one listener in `components/Analytics.tsx`, using `data-track` and `data-location` attributes on links. To track a new button, add those two attributes.

## Marking the key event

GA4 > Admin > Events, find `generate_lead` (it appears after the first one fires), and switch **Mark as key event** on.

## Attribution

On every visit `captureAttribution()` stores `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid` and the first external referrer in a first party cookie `rw_attr` for 30 days. Forms send it with the lead, so a paid or organic source is tied to each lead record. Leads from chatgpt.com, perplexity.ai, gemini.google.com, claude.ai, copilot.microsoft.com or duckduckgo.com carry `aiReferral: true` and the `aiEngine` name.

## Where leads are recorded

Every form, chat conversation, WhatsApp click and tour button click is posted to `/api/lead` and forwarded to `LEAD_WEBHOOK_URL`. See `docs/LEAD-PAYLOAD.md`.
