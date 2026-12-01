import { textParts } from "@/content/confirm";

/** Renders text, flagging unconfirmed {{CONFIRM:...}} values in preview. In production the raw token is kept. */
export function Txt({ children }: { children: string }) {
  return (
    <>
      {textParts(children).map((p, i) =>
        p.confirm ? (
          <mark key={i} className="confirm" title={`Awaiting client confirmation: ${p.confirm}`}>
            {p.text}
          </mark>
        ) : (
          <span key={i} style={{ display: "contents" }}>{p.text}</span>
        ),
      )}
    </>
  );
}
