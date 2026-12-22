# Lead capture payload

`POST /api/lead` (Node runtime) validates with Zod, drops honeypot and too fast submissions, rate limits by IP, then forwards one JSON record to `LEAD_WEBHOOK_URL`. A Make scenario (not built here) should route that webhook to a Google Sheet and the CRM (HubSpot free CRM was discussed), and send a WhatsApp or email alert to the team.

## Sources

`plan_finder`, `callback`, `chatbot`, `pricing_page`, `whatsapp_click`, `tour_cta_click`. The last two are click beacons and carry no personal data.

## Delivery rules

* The handler retries the webhook once. If both attempts fail it logs `LEAD_DELIVERY_FAILED` with the full record (drain it, or search the Vercel logs) and returns HTTP 502 with a WhatsApp fallback link, which the form shows to the visitor. A lead is never dropped silently.
* If `LEAD_WEBHOOK_URL` is missing in production the endpoint returns 503 with the same fallback.
* Rate limit: 8 form posts and 60 click beacons per IP per 10 minutes (in memory per server instance).

## Sample record

```json
{
  "leadId": "RW-MJ3K9X2A-7QZP",
  "timestamp": "2026-12-01T09:14:22.000Z",
  "timestampIST": "2026-12-01T14:44:22.000+05:30",
  "source": "plan_finder",
  "pageUrl": "https://www.rekonworkspace.in/?utm_source=google&utm_medium=cpc&utm_campaign=hsr",
  "name": "",
  "whatsapp": "+919876543210",
  "teamSize": "50 to 100 seats",
  "tourDate": "2026-12-15",
  "message": "",
  "transcript": "",
  "consent": true,
  "consentVersion": "2026-12-01",
  "consentText": "We will use your number only to arrange your tour.",
  "utm": { "utm_source": "google", "utm_medium": "cpc", "utm_campaign": "hsr", "gclid": "test123" },
  "referrer": "https://www.google.com/",
  "aiReferral": false,
  "aiEngine": "",
  "device": "mobile"
}
```

A test fixture lives at `tests/fixtures/lead-plan-finder.json`.

## Google Sheet header row

Paste into row 1, then map the webhook fields to these columns. `utm_*` and `gclid` come from the `utm` object.

```
leadId	timestamp	timestampIST	source	pageUrl	name	whatsapp	teamSize	tourDate	message	transcript	consent	consentVersion	consentText	utm_source	utm_medium	utm_campaign	utm_term	utm_content	gclid	referrer	aiReferral	aiEngine	device
```

The same list is exported as `sheetHeader` in `lib/lead/schema.ts`, and a test fails if the record and the header drift apart.

## Consent

Each form shows a short notice directly above the submit button: "We will use your number only to arrange your tour." Pressing submit is the consent action. The notice text and its version (`consentVersion`, currently 2026-12-01) are stored on the record. Change the version whenever the wording changes.

## Retention

The privacy notice states a retention period as `{{CONFIRM:retention period}}`. The client must decide it, and the sheet and CRM must be cleaned to match.
