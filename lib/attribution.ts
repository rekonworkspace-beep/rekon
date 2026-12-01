// Pure helpers shared by the browser and the lead endpoint.

export const AI_REFERRERS: { host: string; engine: string }[] = [
  { host: "chatgpt.com", engine: "ChatGPT" },
  { host: "perplexity.ai", engine: "Perplexity" },
  { host: "gemini.google.com", engine: "Gemini" },
  { host: "claude.ai", engine: "Claude" },
  { host: "copilot.microsoft.com", engine: "Copilot" },
  { host: "duckduckgo.com", engine: "DuckDuckGo AI assist" },
];

export function classifyReferrer(referrer?: string): { aiReferral: boolean; engine?: string } {
  if (!referrer) return { aiReferral: false };
  let host = "";
  try {
    host = new URL(referrer).hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return { aiReferral: false };
  }
  const hit = AI_REFERRERS.find((r) => host === r.host || host.endsWith(`.${r.host}`));
  return hit ? { aiReferral: true, engine: hit.engine } : { aiReferral: false };
}

export function deviceType(ua = ""): "mobile" | "tablet" | "desktop" {
  if (/ipad|tablet/i.test(ua)) return "tablet";
  if (/mobi|android|iphone/i.test(ua)) return "mobile";
  return "desktop";
}

/** Normalises an Indian mobile number to +91XXXXXXXXXX or returns undefined. */
export function normalisePhone(raw?: string): string | undefined {
  if (!raw) return undefined;
  let d = raw.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  else if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? `+91${d}` : undefined;
}

export function istTimestamp(now: number): string {
  return new Date(now + 5.5 * 3600 * 1000).toISOString().replace("Z", "+05:30");
}
