import { normalisePhone } from "@/lib/attribution";

// The chat component talks to this interface only, so a chatbot platform can be swapped in
// through config without touching the UI. The scripted engine below makes no AI claims.

export type ChatMessage = { id: string; from: "bot" | "user"; text: string; link?: { href: string; label: string } };
export type QuickReply = { label: string; value: string };

export type ChatState = {
  step: "seats" | "name" | "whatsapp" | "consent" | "done";
  teamSize?: string;
  name?: string;
  whatsapp?: string;
  transcript: string[];
};

export type EngineTurn = {
  state: ChatState;
  messages: ChatMessage[];
  quickReplies: QuickReply[];
  inputMode: "text" | "tel" | "none";
  /** Set when the conversation is complete and should be posted to /api/lead. */
  submit?: { teamSize: string; name: string; whatsapp: string; transcript: string };
};

export interface ChatEngine {
  id: string;
  start(): EngineTurn;
  reply(state: ChatState, input: string): EngineTurn;
}

export type ScriptConfig = {
  seatOptions: { label: string; value: string }[];
  whatsappLink: (teamSize: string) => string;
  consentLine: string;
};

let n = 0;
const msg = (from: "bot" | "user", text: string, link?: ChatMessage["link"]): ChatMessage => ({ id: `m${++n}`, from, text, link });

export function scriptedEngine(cfg: ScriptConfig): ChatEngine {
  const seats: QuickReply[] = [...cfg.seatOptions, { label: "Not sure yet", value: "Not sure yet" }];
  return {
    id: "scripted",
    start() {
      return {
        state: { step: "seats", transcript: [] },
        messages: [msg("bot", "Hello, welcome to Rekon Workspace. How many seats is your team looking for?")],
        quickReplies: seats,
        inputMode: "text",
      };
    },
    reply(state, input) {
      const text = input.trim();
      const t = [...state.transcript, `User: ${text}`];
      const echo = msg("user", text);
      switch (state.step) {
        case "seats": {
          const next: ChatState = { ...state, step: "name", teamSize: text, transcript: [...t, "Bot: asked for name"] };
          return { state: next, messages: [echo, msg("bot", "Thank you. What is your name?")], quickReplies: [], inputMode: "text" };
        }
        case "name": {
          if (!text) return { state, messages: [msg("bot", "Please type your name so we know who to reply to.")], quickReplies: [], inputMode: "text" };
          const next: ChatState = { ...state, step: "whatsapp", name: text.slice(0, 120), transcript: [...t, "Bot: asked for WhatsApp number"] };
          return { state: next, messages: [echo, msg("bot", `Thanks, ${next.name}. What is your WhatsApp number?`)], quickReplies: [], inputMode: "tel" };
        }
        case "whatsapp": {
          const n164 = normalisePhone(text);
          if (!n164) {
            return { state: { ...state, transcript: t }, messages: [echo, msg("bot", "That number does not look right. Please enter a 10 digit Indian mobile number.")], quickReplies: [], inputMode: "tel" };
          }
          const next: ChatState = { ...state, step: "consent", whatsapp: n164, transcript: [...t, "Bot: asked for consent"] };
          return {
            state: next,
            messages: [echo, msg("bot", cfg.consentLine)],
            quickReplies: [{ label: "Yes, that is fine", value: "yes" }, { label: "No thanks", value: "no" }],
            inputMode: "none",
          };
        }
        case "consent": {
          if (/^(y|yes)/i.test(text) || text === "yes") {
            const next: ChatState = { ...state, step: "done", transcript: [...t, "Bot: confirmed"] };
            const size = state.teamSize ?? "Not sure yet";
            return {
              state: next,
              messages: [
                msg("user", "Yes, that is fine"),
                msg("bot", "Thank you. A person replies the same day with tour times. You can also continue on WhatsApp now.", {
                  href: cfg.whatsappLink(size),
                  label: "Continue on WhatsApp",
                }),
              ],
              quickReplies: [],
              inputMode: "none",
              submit: { teamSize: size, name: state.name ?? "", whatsapp: state.whatsapp ?? "", transcript: next.transcript.join("\n") },
            };
          }
          return {
            state: { ...state, step: "done", transcript: [...t, "Bot: consent declined"] },
            messages: [msg("user", "No thanks"), msg("bot", "No problem. We have not saved your details. You can message us on WhatsApp whenever you like.", { href: cfg.whatsappLink(state.teamSize ?? "my team"), label: "Message us on WhatsApp" })],
            quickReplies: [],
            inputMode: "none",
          };
        }
        default:
          return { state, messages: [], quickReplies: [], inputMode: "none" };
      }
    },
  };
}
