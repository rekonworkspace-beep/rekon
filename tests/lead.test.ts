import { beforeEach, describe, expect, it, vi } from "vitest";
import { processLead } from "@/lib/lead/handler";
import { resetRateLimit } from "@/lib/lead/rate-limit";
import { sheetHeader } from "@/lib/lead/schema";
import { classifyReferrer, normalisePhone } from "@/lib/attribution";
import fixture from "./fixtures/lead-plan-finder.json";

const ok = () => vi.fn(async () => new Response("ok", { status: 200 }));
const ctx = (over: Record<string, unknown> = {}) => ({
  ip: "1.2.3.4", ua: "Mozilla/5.0 (iPhone) Mobile", webhookUrl: "https://hook.example/test", log: vi.fn(), prod: false, ...over,
});

beforeEach(() => resetRateLimit());

describe("phone and referrer helpers", () => {
  it("normalises Indian numbers to +91", () => {
    expect(normalisePhone("98765 43210")).toBe("+919876543210");
    expect(normalisePhone("+91 98765-43210")).toBe("+919876543210");
    expect(normalisePhone("09876543210")).toBe("+919876543210");
    expect(normalisePhone("12345")).toBeUndefined();
    expect(normalisePhone("5876543210")).toBeUndefined();
  });
  it("flags AI referrers", () => {
    expect(classifyReferrer("https://chatgpt.com/").aiReferral).toBe(true);
    expect(classifyReferrer("https://www.perplexity.ai/search").engine).toBe("Perplexity");
    expect(classifyReferrer("https://gemini.google.com/app").aiReferral).toBe(true);
    expect(classifyReferrer("https://claude.ai/chat/1").aiReferral).toBe(true);
    expect(classifyReferrer("https://copilot.microsoft.com/").aiReferral).toBe(true);
    expect(classifyReferrer("https://duckduckgo.com/?q=x").aiReferral).toBe(true);
    expect(classifyReferrer("https://www.google.com/").aiReferral).toBe(false);
    expect(classifyReferrer(undefined).aiReferral).toBe(false);
  });
});

describe("POST /api/lead handler", () => {
  it("accepts a valid plan finder lead and forwards a full record", async () => {
    const f = ok();
    const r = await processLead({ ...fixture, referrer: "https://chatgpt.com/" }, ctx({ fetchImpl: f, now: 1_800_000_000_000 }));
    expect(r.status).toBe(200);
    expect(f).toHaveBeenCalledTimes(1);
    const sent = JSON.parse((f.mock.calls[0] as unknown as [string, { body: string }])[1].body);
    expect(sent.whatsapp).toBe("+919876543210");
    expect(sent.aiReferral).toBe(true);
    expect(sent.aiEngine).toBe("ChatGPT");
    expect(sent.device).toBe("mobile");
    expect(sent.timestampIST).toMatch(/\+05:30$/);
    expect(sent.leadId).toMatch(/^RW-/);
    expect(sent.consent).toBe(true);
    expect(sent.consentVersion).toBe("2026-12-01");
  });

  it("record keys match the Google Sheet header columns", async () => {
    const f = ok();
    await processLead(fixture, ctx({ fetchImpl: f }));
    const sent = JSON.parse((f.mock.calls[0] as unknown as [string, { body: string }])[1].body);
    const flat = new Set([...Object.keys(sent).filter((k) => k !== "utm"), ...Object.keys(sent.utm).map((k) => k)]);
    for (const col of sheetHeader) if (!col.startsWith("utm_") && col !== "gclid") expect(flat.has(col)).toBe(true);
  });

  it("retries once, then reports failure with a WhatsApp fallback and logs the record", async () => {
    const f = vi.fn(async () => new Response("no", { status: 500 }));
    const c = ctx({ fetchImpl: f });
    const r = await processLead(fixture, c);
    expect(f).toHaveBeenCalledTimes(2);
    expect(r.status).toBe(502);
    expect(String(r.body.fallbackWhatsapp)).toContain("https://wa.me/");
    expect(c.log).toHaveBeenCalledWith("LEAD_DELIVERY_FAILED", expect.objectContaining({ source: "plan_finder" }));
  });

  it("succeeds when the retry works", async () => {
    const f = vi.fn().mockResolvedValueOnce(new Response("no", { status: 500 })).mockResolvedValueOnce(new Response("ok"));
    const r = await processLead(fixture, ctx({ fetchImpl: f }));
    expect(r.status).toBe(200);
    expect(f).toHaveBeenCalledTimes(2);
  });

  it("drops honeypot submissions without forwarding", async () => {
    const f = ok();
    const r = await processLead({ ...fixture, website: "http://spam" }, ctx({ fetchImpl: f }));
    expect(r.status).toBe(200);
    expect(f).not.toHaveBeenCalled();
  });

  it("drops submissions that were filled in too fast", async () => {
    const f = ok();
    const now = 1_800_000_000_000;
    const r = await processLead({ ...fixture, startedAt: now - 500 }, ctx({ fetchImpl: f, now }));
    expect(r.status).toBe(200);
    expect(f).not.toHaveBeenCalled();
  });

  it("rejects bad numbers and missing consent", async () => {
    const bad = await processLead({ ...fixture, whatsapp: "123" }, ctx({ fetchImpl: ok() }));
    expect(bad.status).toBe(422);
    expect(bad.body.fields).toContain("whatsapp");
    const noConsent = await processLead({ ...fixture, consent: false }, ctx({ fetchImpl: ok() }));
    expect(noConsent.body.fields).toContain("consent");
  });

  it("requires a name for callback and chatbot sources", async () => {
    const r = await processLead({ ...fixture, source: "callback", name: "" }, ctx({ fetchImpl: ok() }));
    expect(r.status).toBe(422);
    expect(r.body.fields).toContain("name");
  });

  it("strips personal data from click beacons", async () => {
    const f = ok();
    await processLead({ source: "whatsapp_click", name: "Asha", whatsapp: "9876543210", message: "hi", pageUrl: "https://x/" }, ctx({ fetchImpl: f }));
    const sent = JSON.parse((f.mock.calls[0] as unknown as [string, { body: string }])[1].body);
    expect(sent.name).toBe("");
    expect(sent.whatsapp).toBe("");
    expect(sent.message).toBe("");
    expect(sent.source).toBe("whatsapp_click");
  });

  it("rate limits by IP", async () => {
    const f = ok();
    let last = 200;
    for (let i = 0; i < 10; i++) last = (await processLead(fixture, ctx({ fetchImpl: f }))).status;
    expect(last).toBe(429);
  });

  it("never drops a lead silently when the webhook is missing in production", async () => {
    const r = await processLead(fixture, ctx({ webhookUrl: undefined, prod: true }));
    expect(r.status).toBe(503);
    expect(r.body.fallbackWhatsapp).toBeTruthy();
  });

  it("rejects unknown sources and malformed bodies", async () => {
    expect((await processLead({ source: "nope" }, ctx())).status).toBe(400);
    expect((await processLead(null, ctx())).status).toBe(400);
  });
});
