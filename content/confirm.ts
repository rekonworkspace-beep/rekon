import { isProd } from "./site";

// Unconfirmed client facts are written as {{CONFIRM:label}} or {{CONFIRM:label|default value}}.
// In development and preview the default value shows (flagged). In production the raw token is left
// in place on purpose, so `npm run preflight` fails the release until the client confirms.

export const CONFIRM_RE = /\{\{CONFIRM:([^}|]+?)(?:\|([^}]*))?\}\}/g;

export function confirm(label: string, value?: string): string {
  return `{{CONFIRM:${label}${value ? `|${value}` : ""}}}`;
}

export function hasConfirm(s: string): boolean {
  return s.includes("{{CONFIRM:");
}

export function confirmLabels(s: string): string[] {
  return Array.from(s.matchAll(CONFIRM_RE)).map((m) => m[1].trim());
}

/** Text with tokens resolved for the current environment. Used for schema, llms.txt and visible copy. */
export function plainText(s: string, prod: boolean = isProd): string {
  if (prod) return s;
  return s.replace(CONFIRM_RE, (_m, label: string, value?: string) => (value ? value : `[${label.trim()}]`));
}

export type TextPart = { text: string; confirm?: string };

/** Splits text into parts so the UI can flag unconfirmed values in preview. */
export function textParts(s: string, prod: boolean = isProd): TextPart[] {
  if (prod) return [{ text: s }];
  const parts: TextPart[] = [];
  let last = 0;
  for (const m of s.matchAll(CONFIRM_RE)) {
    const idx = m.index ?? 0;
    if (idx > last) parts.push({ text: s.slice(last, idx) });
    parts.push({ text: m[2] ? m[2] : `[${m[1].trim()}]`, confirm: m[1].trim() });
    last = idx + m[0].length;
  }
  if (last < s.length) parts.push({ text: s.slice(last) });
  return parts;
}
