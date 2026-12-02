"use client";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { extProps } from "@/lib/links";
import { scriptedEngine, type ChatMessage, type ChatState, type QuickReply } from "@/lib/chat/engine";
import { submitLead, track } from "@/lib/analytics";

type Props = {
  seatOptions: { label: string; value: string }[];
  consentLine: string;
  consentVersion: string;
  waBase: string; // https://wa.me/<n>?text=
  waTemplate: string; // message with {size}
  title: string;
  subtitle: string;
};

export function ChatAssistant(p: Props) {
  const uid = useId();
  const engine = useMemo(
    () =>
      scriptedEngine({
        seatOptions: p.seatOptions,
        consentLine: p.consentLine,
        whatsappLink: (size) => `${p.waBase}${encodeURIComponent(p.waTemplate.replace("{size}", size))}`,
      }),
    [p],
  );
  const [state, setState] = useState<ChatState>({ step: "seats", transcript: [] });
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [quick, setQuick] = useState<QuickReply[]>([]);
  const [mode, setMode] = useState<"text" | "tel" | "none">("text");
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const started = useRef(false);
  const startedAt = useRef(0);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = engine.start();
    setState(t.state); setMessages(t.messages); setQuick(t.quickReplies); setMode(t.inputMode);
    startedAt.current = Date.now();
  }, [engine]);

  useEffect(() => { logRef.current?.scrollTo({ top: logRef.current.scrollHeight }); }, [messages]);

  async function send(text: string) {
    if (!text.trim() || busy) return;
    if (!started.current) { started.current = true; track("chatbot_start"); }
    const t = engine.reply(state, text);
    setState(t.state);
    setMessages((m) => [...m, ...t.messages]);
    setQuick(t.quickReplies);
    setMode(t.inputMode);
    setInput("");
    if (t.submit) {
      setBusy(true);
      const res = await submitLead({
        source: "chatbot", name: t.submit.name, whatsapp: t.submit.whatsapp, teamSize: t.submit.teamSize,
        transcript: t.submit.transcript, consent: true, consentVersion: p.consentVersion, consentText: p.consentLine,
        startedAt: startedAt.current,
      });
      setBusy(false);
      if (res.ok) { track("chatbot_complete"); track("generate_lead", { source: "chatbot" }); }
      else {
        setMessages((m) => [...m, {
          id: `err${Date.now()}`, from: "bot",
          text: "We could not save that just now. Please message us on WhatsApp so nothing is lost.",
          link: { href: res.fallbackWhatsapp ?? `${p.waBase}`, label: "Message us on WhatsApp" },
        }]);
      }
    }
  }

  return (
    <div className="chat">
      <div className="chat-head">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="8" width="16" height="12" rx="3" /><path d="M12 8V4" />
          <circle cx="9" cy="14" r="1" fill="#F2A33A" stroke="none" /><circle cx="15" cy="14" r="1" fill="#F2A33A" stroke="none" />
        </svg>
        <div><strong>{p.title}</strong><span className="caption">{p.subtitle}</span></div>
      </div>
      <div className="chat-body" ref={logRef} role="log" aria-live="polite" aria-label="Chat with the Rekon assistant" tabIndex={0}>
        {messages.map((m) => (
          <div key={m.id} className={`bubble ${m.from}`}>
            <span className="sr-only">{m.from === "bot" ? "Rekon assistant: " : "You: "}</span>
            {m.text}
            {m.link && (
              <div style={{ paddingTop: 8 }}>
                <a href={m.link.href} {...extProps(m.link.href)} data-track="whatsapp_click" data-location="chat">{m.link.label}</a>
              </div>
            )}
          </div>
        ))}
        {quick.length > 0 && (
          <div className="quick" role="group" aria-label="Quick replies">
            {quick.map((q) => (
              <button key={q.label} type="button" onClick={() => send(q.value)}>{q.label}</button>
            ))}
          </div>
        )}
      </div>
      {mode !== "none" && (
        <form className="chat-input" onSubmit={(e) => { e.preventDefault(); send(input); }}>
          <div className="field">
            <label htmlFor={`${uid}-msg`} className="sr-only">Type a message</label>
            <input id={`${uid}-msg`} type={mode === "tel" ? "tel" : "text"} inputMode={mode === "tel" ? "tel" : "text"}
              autoComplete={mode === "tel" ? "tel" : "off"} placeholder={mode === "tel" ? "+91" : "Type a message"}
              value={input} onChange={(e) => setInput(e.target.value)} />
          </div>
          <button className="btn btn-navy" type="submit" style={{ minHeight: 48, padding: "0 20px" }}>Send</button>
        </form>
      )}
    </div>
  );
}
