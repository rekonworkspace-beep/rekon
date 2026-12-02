"use client";
import { useEffect, useId, useRef, useState } from "react";
import { normalisePhone } from "@/lib/attribution";
import { submitLead, track, type EventName } from "@/lib/analytics";

export type FormField = "name" | "whatsapp" | "teamSizeSelect" | "teamSizeText" | "tourDate" | "message";

type Props = {
  source: "plan_finder" | "callback" | "pricing_page";
  fields: FormField[];
  button: string;
  consent: string;
  consentVersion: string;
  seatOptions: { value: string; label: string }[];
  event: EventName;
  variant?: "finder" | "stack";
  waFallback: string;
  successText?: string;
};

const PHONE_PATTERN = "(\\+?91[\\s-]?)?0?[6-9]\\d{4}[\\s-]?\\d{5}";

export function LeadForm(p: Props) {
  const uid = useId();
  const startedAt = useRef(0);
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [fallback, setFallback] = useState(p.waFallback);
  const finder = p.variant === "finder";
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => { startedAt.current = Date.now(); }, []);
  useEffect(() => { if (status === "ok" || status === "error") statusRef.current?.focus(); }, [status]);

  const id = (f: string) => `${uid}-${f}`;
  const has = (f: FormField) => p.fields.includes(f);
  const today = new Date().toISOString().slice(0, 10);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) ?? "").trim();
    const next: Record<string, string> = {};
    if (has("name") && !v("name")) next.name = "Please enter your name.";
    if (!normalisePhone(v("whatsapp"))) next.whatsapp = "Please enter a 10 digit Indian mobile number, for example 98765 43210.";
    if (has("teamSizeSelect") && !v("teamSize")) next.teamSize = "Please choose a team size.";
    setErrors(next);
    if (Object.keys(next).length) {
      (e.currentTarget.querySelector(`#${CSS.escape(id(Object.keys(next)[0]))}`) as HTMLElement | null)?.focus();
      return;
    }
    setStatus("sending");
    const res = await submitLead({
      source: p.source,
      name: v("name") || undefined,
      whatsapp: v("whatsapp"),
      teamSize: v("teamSize") || undefined,
      tourDate: v("tourDate") || undefined,
      message: v("message") || undefined,
      consent: true,
      consentVersion: p.consentVersion,
      consentText: p.consent,
      website: v("website"),
      startedAt: startedAt.current,
    });
    if (res.ok) {
      setStatus("ok");
      track("generate_lead", { source: p.source });
      track(p.event, { source: p.source });
    } else {
      if (res.fallbackWhatsapp) setFallback(res.fallbackWhatsapp);
      setStatus("error");
    }
  }

  const err = (k: string) =>
    errors[k] ? <p className="field-error" id={id(`${k}-err`)}>{errors[k]}</p> : null;
  const aria = (k: string) => (errors[k] ? { "aria-invalid": true as const, "aria-describedby": id(`${k}-err`) } : {});

  if (status === "ok") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="form-status ok" style={finder ? { flex: "1 1 100%" } : undefined}>
        {p.successText ?? "Thank you. A person replies the same day with tour times."}{" "}
        <a href={fallback} target="_blank" rel="noopener noreferrer" style={{ color: "inherit" }} data-track="whatsapp_click" data-location="form_success">Continue on WhatsApp</a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className={finder ? undefined : "stack-form"} style={finder ? { display: "contents" } : undefined} data-source={p.source}>
      <div className="hp" aria-hidden="true">
        <label>Leave this field empty<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {has("name") && (
        <div className="field">
          <label htmlFor={id("name")}>Name</label>
          <input id={id("name")} name="name" type="text" autoComplete="name" placeholder="Your full name" {...aria("name")} />
          {err("name")}
        </div>
      )}
      {has("teamSizeSelect") && (
        <div className="field">
          <label htmlFor={id("teamSize")}>Team size</label>
          <select id={id("teamSize")} name="teamSize" defaultValue={p.seatOptions[0]?.label} {...aria("teamSize")}>
            {p.seatOptions.map((o) => <option key={o.value} value={o.label}>{o.label}</option>)}
          </select>
          {err("teamSize")}
        </div>
      )}
      {has("teamSizeText") && (
        <div className="field">
          <label htmlFor={id("teamSize")}>Team size</label>
          <input id={id("teamSize")} name="teamSize" type="text" inputMode="numeric" placeholder="For example, 120" />
        </div>
      )}
      {has("tourDate") && (
        <div className="field">
          <label htmlFor={id("tourDate")}>Preferred tour date</label>
          <input id={id("tourDate")} name="tourDate" type="date" min={today} />
        </div>
      )}
      <div className="field">
        <label htmlFor={id("whatsapp")}>WhatsApp number</label>
        <input id={id("whatsapp")} name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91" pattern={PHONE_PATTERN} {...aria("whatsapp")} />
        {err("whatsapp")}
      </div>
      {has("message") && (
        <div className="field">
          <label htmlFor={id("message")}>Anything we should know (optional)</label>
          <textarea id={id("message")} name="message" maxLength={1000} />
        </div>
      )}
      <button className="btn" type="submit" disabled={status === "sending"} style={finder ? { flex: "0 0 auto" } : { alignSelf: "flex-start" }}>
        {status === "sending" ? "Sending" : p.button}
      </button>
      <p className={`consent ${finder ? "light consent-row" : ""}`}>{p.consent}</p>
      <div ref={statusRef} tabIndex={-1} aria-live="polite" style={finder ? { flex: "1 1 100%" } : undefined}>
        {status === "error" && (
          <p className="form-status err">
            We could not send that just now. Please message us on WhatsApp instead:{" "}
            <a href={fallback} target="_blank" rel="noopener noreferrer" style={{ color: "inherit" }} data-track="whatsapp_click" data-location="form_error">Message us on WhatsApp</a>.
          </p>
        )}
      </div>
    </form>
  );
}
