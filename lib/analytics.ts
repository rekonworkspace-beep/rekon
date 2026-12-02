// Browser helpers. No personal data ever goes to GA4: events carry a source, a location or a slug only.

export type EventName =
  | "generate_lead" | "whatsapp_click" | "phone_click" | "email_click" | "tour_cta_click"
  | "team_trial_click" | "chatbot_start" | "chatbot_complete" | "callback_submit" | "plan_finder_submit"
  | "faq_open" | "video_play" | "outbound_instagram_click" | "outbound_social_click" | "scroll_75" | "pricing_submit";

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    gtag?: Gtag;
    dataLayer?: unknown[];
    clarity?: (...args: unknown[]) => void;
  }
}

export function track(name: EventName, params: Record<string, string | number | boolean> = {}) {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", name, params);
  } catch {
    /* analytics must never break the page */
  }
}

const COOKIE = "rw_attr";
const THIRTY_DAYS = 30 * 24 * 60 * 60;

export type Attribution = { utm: Record<string, string>; referrer: string };

const KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid"];

function readCookie(): Attribution | undefined {
  try {
    const m = document.cookie.split("; ").find((c) => c.startsWith(`${COOKIE}=`));
    return m ? (JSON.parse(decodeURIComponent(m.slice(COOKIE.length + 1))) as Attribution) : undefined;
  } catch {
    return undefined;
  }
}

/** Stores UTMs, gclid and the first external referrer in a first party cookie for 30 days. */
export function captureAttribution() {
  if (typeof document === "undefined") return;
  try {
    const params = new URLSearchParams(window.location.search);
    const utm: Record<string, string> = {};
    for (const k of KEYS) {
      const v = params.get(k);
      if (v) utm[k] = v.slice(0, 200);
    }
    const existing = readCookie();
    const ref = document.referrer && !document.referrer.startsWith(window.location.origin) ? document.referrer : "";
    if (Object.keys(utm).length || (!existing && ref)) {
      const next: Attribution = {
        utm: Object.keys(utm).length ? utm : existing?.utm ?? {},
        referrer: Object.keys(utm).length || !existing ? ref || existing?.referrer || "" : existing.referrer,
      };
      document.cookie = `${COOKIE}=${encodeURIComponent(JSON.stringify(next))}; max-age=${THIRTY_DAYS}; path=/; SameSite=Lax`;
    }
  } catch {
    /* ignore */
  }
}

export function getAttribution(): Attribution {
  const c = typeof document !== "undefined" ? readCookie() : undefined;
  return c ?? { utm: {}, referrer: typeof document !== "undefined" ? document.referrer : "" };
}

export type LeadPayload = {
  source: string;
  name?: string;
  whatsapp?: string;
  teamSize?: string;
  tourDate?: string;
  message?: string;
  transcript?: string;
  consent?: boolean;
  consentVersion?: string;
  consentText?: string;
  website?: string;
  startedAt?: number;
};

export type LeadResponse = { ok: boolean; status: number; fallbackWhatsapp?: string; fields?: string[] };

export async function submitLead(p: LeadPayload): Promise<LeadResponse> {
  const a = getAttribution();
  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...p, pageUrl: window.location.href, utm: a.utm, referrer: a.referrer }),
      keepalive: true,
    });
    const j = (await res.json().catch(() => ({}))) as Partial<LeadResponse>;
    return { ok: res.ok && j.ok !== false, status: res.status, fallbackWhatsapp: j.fallbackWhatsapp, fields: j.fields };
  } catch {
    return { ok: false, status: 0 };
  }
}

/** Fire and forget: used for click beacons that carry no personal data. */
export function beacon(source: "whatsapp_click" | "tour_cta_click") {
  void submitLead({ source });
}
