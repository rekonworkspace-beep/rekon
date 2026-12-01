import { expect } from "vitest";
import { scriptedEngine } from "@/lib/chat/engine";

export function chatTest() {
  const e = scriptedEngine({
    seatOptions: [{ label: "50 to 100", value: "50 to 100 seats" }],
    whatsappLink: (s) => `https://wa.me/?text=${encodeURIComponent(s)}`,
    consentLine: "We will use your number only to arrange your tour. Is that all right?",
  });
  let t = e.start();
  expect(t.messages[0].text).toContain("How many seats");
  expect(t.quickReplies.map((q) => q.label)).toContain("Not sure yet");
  t = e.reply(t.state, "50 to 100 seats");
  expect(t.state.step).toBe("name");
  t = e.reply(t.state, "Asha");
  expect(t.state.step).toBe("whatsapp");
  t = e.reply(t.state, "12345");
  expect(t.state.step).toBe("whatsapp"); // rejected
  t = e.reply(t.state, "98765 43210");
  expect(t.state.step).toBe("consent");
  expect(t.submit).toBeUndefined();
  t = e.reply(t.state, "yes");
  expect(t.submit).toMatchObject({ name: "Asha", whatsapp: "+919876543210", teamSize: "50 to 100 seats" });
  expect(t.messages.at(-1)?.link?.href).toContain("wa.me");
  // declining saves nothing
  let d = e.reply(e.reply(e.reply(e.reply(e.start().state, "Not sure yet").state, "Ravi").state, "9876543210").state, "no");
  expect(d.submit).toBeUndefined();
}
