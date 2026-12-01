import { z } from "zod";

export const leadSources = [
  "plan_finder",
  "callback",
  "chatbot",
  "pricing_page",
  "whatsapp_click",
  "tour_cta_click",
] as const;
export type LeadSource = (typeof leadSources)[number];

export const formSources: LeadSource[] = ["plan_finder", "callback", "chatbot", "pricing_page"];

export const leadInput = z.object({
  source: z.enum(leadSources),
  pageUrl: z.string().max(500).optional(),
  name: z.string().trim().max(120).optional(),
  whatsapp: z.string().trim().max(24).optional(),
  teamSize: z.string().trim().max(40).optional(),
  tourDate: z.string().trim().max(20).optional(),
  message: z.string().trim().max(1000).optional(),
  transcript: z.string().max(4000).optional(),
  consent: z.boolean().optional(),
  consentVersion: z.string().max(20).optional(),
  consentText: z.string().max(300).optional(),
  utm: z.record(z.string(), z.string().max(200)).optional(),
  referrer: z.string().max(500).optional(),
  /** Honeypot. Humans never see or fill it. */
  website: z.string().max(200).optional(),
  /** Epoch ms when the form was shown. Used for the time based check. */
  startedAt: z.number().optional(),
});
export type LeadInput = z.infer<typeof leadInput>;

export type LeadRecord = {
  leadId: string;
  timestamp: string;
  timestampIST: string;
  source: LeadSource;
  pageUrl: string;
  name: string;
  whatsapp: string;
  teamSize: string;
  tourDate: string;
  message: string;
  transcript: string;
  consent: boolean;
  consentVersion: string;
  consentText: string;
  utm: Record<string, string>;
  referrer: string;
  aiReferral: boolean;
  aiEngine: string;
  device: "mobile" | "tablet" | "desktop";
};

/** Header row for the Google Sheet. Keep in step with LeadRecord. See docs/LEAD-PAYLOAD.md. */
export const sheetHeader = [
  "leadId", "timestamp", "timestampIST", "source", "pageUrl", "name", "whatsapp", "teamSize", "tourDate",
  "message", "transcript", "consent", "consentVersion", "consentText", "utm_source", "utm_medium",
  "utm_campaign", "utm_term", "utm_content", "gclid", "referrer", "aiReferral", "aiEngine", "device",
] as const;
