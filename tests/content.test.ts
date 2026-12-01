import { describe, expect, it } from "vitest";
import { chatTest } from "./chat-helper";
import { formatINR, seatBands, site } from "@/content/site";
import { confirm, plainText, textParts } from "@/content/confirm";
import { buildRobotsTxt, searchAndRetrievalBots, trainingBots } from "@/lib/robots";
import { buildLlmsFullTxt, buildLlmsTxt } from "@/lib/llms";
import { graph, localBusiness, faqPage } from "@/lib/schema";
import { faq } from "@/content/faq";
import { plans, visiblePlans } from "@/content/plans";

describe("formatting", () => {
  it("uses Indian digit grouping", () => {
    expect(formatINR(5500)).toBe("₹5,500");
    expect(formatINR(12000)).toBe("₹12,000");
    expect(formatINR(150000)).toBe("₹1,50,000");
  });
  it("derives seat bands from minSeats", () => {
    const b = seatBands().map((x) => x.label);
    expect(b[0]).toBe(`${site.minSeats} to 100 seats`);
    expect(b[b.length - 1]).toBe("200 seats and above");
  });
});

describe("confirm tokens", () => {
  it("leave the raw token in production and flag it in preview", () => {
    const t = confirm("address", "151 Example Road");
    expect(plainText(t, true)).toBe(t);
    expect(plainText(t, false)).toBe("151 Example Road");
    expect(plainText(confirm("GST wording"), false)).toBe("[GST wording]");
    expect(textParts(`a ${confirm("x")} b`, false).some((p) => p.confirm === "x")).toBe(true);
  });
});

describe("robots.txt", () => {
  it("repeats Disallow /api/ in every named group", () => {
    const txt = buildRobotsTxt({ prod: true, allowTraining: true });
    const groups = txt.split("\n\n").filter((g) => g.startsWith("User-agent"));
    expect(groups.length).toBe(1 + searchAndRetrievalBots.length + trainingBots.length);
    for (const g of groups) expect(g).toContain("Disallow: /api/");
    expect(txt).toMatch(/Sitemap: https:\/\/.+\/sitemap\.xml/);
  });
  it("ALLOW_AI_TRAINING=false blocks only the training group", () => {
    const txt = buildRobotsTxt({ prod: true, allowTraining: false });
    for (const b of trainingBots) expect(txt).toContain(`User-agent: ${b}\nDisallow: /\n`);
    for (const b of searchAndRetrievalBots) expect(txt).toContain(`User-agent: ${b}\nAllow: /\nDisallow: /api/`);
  });
  it("disallows everything outside production", () => {
    expect(buildRobotsTxt({ prod: false })).toBe("User-agent: *\nDisallow: /\n");
  });
});

describe("llms.txt", () => {
  it("follows the proposed format and stays small", () => {
    const t = buildLlmsTxt();
    expect(t.startsWith("# Rekon Workspace\n\n> ")).toBe(true);
    expect(t).toContain("## Key pages");
    expect(t).toContain("Rekon Work Space");
    expect(Buffer.byteLength(buildLlmsFullTxt())).toBeLessThan(15 * 1024);
  });
  it("reads the seat threshold from config", () => {
    expect(buildLlmsTxt()).toContain(`teams of ${site.minSeats} seats and above`);
  });
});

describe("schema", () => {
  it("emits one graph with shared ids", () => {
    const g = graph([]);
    const ids = g["@graph"].map((n) => n["@id"]);
    expect(ids).toContain(`${site.url}/#organization`);
    expect(ids).toContain(`${site.url}/#localbusiness`);
  });
  it("LocalBusiness has the alternate name and no rating markup", () => {
    const lb = localBusiness();
    expect(lb.alternateName).toEqual(["Rekon Work Space"]);
    expect(JSON.stringify(lb)).not.toMatch(/AggregateRating|Review/);
  });
  it("FAQ schema text is the visible text", () => {
    const f = faqPage("/", faq.slice(0, 2)) as { mainEntity: { acceptedAnswer: { text: string } }[] };
    expect(f.mainEntity[0].acceptedAnswer.text).toBe(plainText(faq[0].answer));
  });
});

describe("plans", () => {
  it("hides the private suite by default and keeps two cards", () => {
    expect(plans.find((p) => p.id === "private-suite")?.visible).toBe(false);
    expect(visiblePlans().length).toBe(2);
  });
});

describe("scripted chat", () => {
  it("collects seats, name, number and consent, then submits", () => chatTest());
});
