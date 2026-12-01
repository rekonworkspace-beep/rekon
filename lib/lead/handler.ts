import { classifyReferrer, deviceType, istTimestamp, normalisePhone } from "@/lib/attribution";
import { whatsappLink, whatsappMessages } from "@/content/facts";
import { isProd } from "@/content/site";
import { rateLimit } from "./rate-limit";
import { formSources, leadInput, type LeadRecord } from "./schema";

export type LeadContext = {
  ip: string;
  ua: string;
  now?: number;
  webhookUrl?: string;
  fetchImpl?: typeof fetch;
  log?: (msg: string, extra?: unknown) => void;
  prod?: boolean;
};

export type LeadResult = { status: number; body: Record<string, unknown> };

const MIN_FILL_MS = 2500;
const consentFallbackText = "We will use your number only to arrange your tour.";

function leadId(now: number): string {
  return `RW-${now.toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

async function postWithRetry(url: string, record: LeadRecord, f: typeof fetch): Promise<boolean> {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await f(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(record),
        signal: AbortSignal.timeout(8000),
      });
      if (res.ok) return true;
    } catch {
      /* retry once */
    }
  }
  return false;
}

export async function processLead(raw: unknown, ctx: LeadContext): Promise<LeadResult> {
  const now = ctx.now ?? Date.now();
  const log = ctx.log ?? ((m, e) => console.error(m, e));
  const fallback = whatsappLink(whatsappMessages.generic);

  const parsed = leadInput.safeParse(raw);
  if (!parsed.success) {
    return { status: 400, body: { ok: false, error: "invalid_request", fields: parsed.error.issues.map((i) => String(i.path[0])) } };
  }
  const d = parsed.data;
  const isForm = formSources.includes(d.source);

  // Honeypot: pretend success so bots learn nothing.
  if (d.website) return { status: 200, body: { ok: true } };

  if (!rateLimit(`${isForm ? "f" : "c"}:${ctx.ip}`, isForm ? 8 : 60, 10 * 60 * 1000, now)) {
    return { status: 429, body: { ok: false, error: "rate_limited", fallbackWhatsapp: fallback } };
  }

  let phone = "";
  if (isForm) {
    if (typeof d.startedAt === "number" && now - d.startedAt < MIN_FILL_MS) {
      return { status: 200, body: { ok: true } }; // too fast to be a person, drop quietly
    }
    const errors: string[] = [];
    const n = normalisePhone(d.whatsapp);
    if (!n) errors.push("whatsapp");
    if (d.source !== "plan_finder" && !d.name) errors.push("name");
    if (!d.consent) errors.push("consent");
    if (errors.length) return { status: 422, body: { ok: false, error: "validation", fields: errors } };
    phone = n!;
  }

  const ref = classifyReferrer(d.referrer);
  const record: LeadRecord = {
    leadId: leadId(now),
    timestamp: new Date(now).toISOString(),
    timestampIST: istTimestamp(now),
    source: d.source,
    pageUrl: d.pageUrl ?? "",
    // Click beacons carry no personal data, whatever the client sent.
    name: isForm ? d.name ?? "" : "",
    whatsapp: phone,
    teamSize: isForm ? d.teamSize ?? "" : "",
    tourDate: isForm ? d.tourDate ?? "" : "",
    message: isForm ? d.message ?? "" : "",
    transcript: isForm ? d.transcript ?? "" : "",
    consent: isForm ? d.consent === true : false,
    consentVersion: isForm ? d.consentVersion ?? "" : "",
    consentText: isForm ? d.consentText ?? consentFallbackText : "",
    utm: d.utm ?? {},
    referrer: d.referrer ?? "",
    aiReferral: ref.aiReferral,
    aiEngine: ref.engine ?? "",
    device: deviceType(ctx.ua),
  };

  const url = ctx.webhookUrl ?? process.env.LEAD_WEBHOOK_URL;
  const prod = ctx.prod ?? isProd;
  if (!url) {
    log("LEAD_WEBHOOK_NOT_CONFIGURED", { leadId: record.leadId, source: record.source });
    if (prod) return { status: 503, body: { ok: false, error: "delivery_unavailable", fallbackWhatsapp: fallback } };
    return { status: 200, body: { ok: true, leadId: record.leadId, delivered: false } };
  }

  const ok = await postWithRetry(url, record, ctx.fetchImpl ?? fetch);
  if (!ok) {
    // Never lose a lead silently: the full record goes to the log drain for manual recovery.
    log("LEAD_DELIVERY_FAILED", record);
    return { status: 502, body: { ok: false, error: "delivery_failed", leadId: record.leadId, fallbackWhatsapp: fallback } };
  }
  return { status: 200, body: { ok: true, leadId: record.leadId, delivered: true } };
}
