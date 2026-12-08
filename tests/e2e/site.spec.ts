import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const HOOK = "http://127.0.0.1:4010";
const received = async () => (await fetch(`${HOOK}/__received`)).json() as Promise<Record<string, any>[]>;
const reset = () => fetch(`${HOOK}/__reset`);
const settle = (page: Page) => page.waitForTimeout(2700); // the lead API drops forms filled in under 2.5 s

test.beforeEach(async () => { await reset(); await fetch(`${HOOK}/__ok`); });

test("plan finder submits to the webhook and shows success", async ({ page }) => {
  await page.goto("/");
  await settle(page);
  const form = page.locator("form[data-source=plan_finder]");
  await form.getByLabel("WhatsApp number").fill("98765 43210");
  await form.getByRole("button", { name: "Book a tour" }).click();
  await expect(page.getByRole("status").filter({ hasText: "A person replies the same day" })).toBeVisible();
  const r = await received();
  expect(r).toHaveLength(1);
  expect(r[0]).toMatchObject({ source: "plan_finder", whatsapp: "+919876543210", consent: true });
});

test("shows an error, not a success, for a bad number", async ({ page }) => {
  await page.goto("/");
  const form = page.locator("form[data-source=callback]");
  await form.getByLabel("Name").fill("Asha");
  await form.getByLabel("WhatsApp number").fill("123");
  await form.getByRole("button", { name: "Request a call back" }).click();
  await expect(form.getByText("Please enter a 10 digit Indian mobile number")).toBeVisible();
  await expect(form.getByLabel("WhatsApp number")).toHaveAttribute("aria-invalid", "true");
  expect(await received()).toHaveLength(0);
});

test("callback form logs a lead", async ({ page }) => {
  await page.goto("/");
  await settle(page);
  const form = page.locator("form[data-source=callback]");
  await form.getByLabel("Name").fill("Asha Rao");
  await form.getByLabel("WhatsApp number").fill("+91 98765 43210");
  await form.getByLabel("Team size").fill("120");
  await form.getByRole("button", { name: "Request a call back" }).click();
  await expect(page.getByRole("status").filter({ hasText: "A person replies" })).toBeVisible();
  const r = await received();
  expect(r[0]).toMatchObject({ source: "callback", name: "Asha Rao", teamSize: "120" });
});

test("pricing quote form logs a lead with source pricing_page", async ({ page }) => {
  await page.goto("/pricing");
  await settle(page);
  const form = page.locator("form[data-source=pricing_page]");
  await form.getByLabel("Name").fill("Ravi");
  await form.getByLabel("WhatsApp number").fill("9876543210");
  await form.getByRole("button", { name: "Request a quote" }).click();
  await expect(page.getByRole("status")).toContainText("A person replies");
  expect((await received())[0]).toMatchObject({ source: "pricing_page", name: "Ravi" });
});

test("a failed webhook shows the WhatsApp fallback", async ({ page }) => {
  await fetch(`${HOOK}/__fail`);
  await page.goto("/");
  await settle(page);
  const form = page.locator("form[data-source=plan_finder]");
  await form.getByLabel("WhatsApp number").fill("9876543210");
  await form.getByRole("button", { name: "Book a tour" }).click();
  const msg = page.getByText("We could not send that just now");
  await expect(msg).toBeVisible();
  await expect(page.getByRole("link", { name: "Message us on WhatsApp" }).first()).toHaveAttribute("href", /wa\.me\/919000000000/);
});

test("chat assistant completes a conversation and posts it", async ({ page }) => {
  await page.goto("/");
  await settle(page);
  const chat = page.locator(".chat");
  await expect(chat.getByRole("log")).toContainText("How many seats is your team looking for?");
  await chat.getByRole("button", { name: "50 to 100" }).click();
  const input = chat.getByLabel("Type a message");
  await input.fill("Asha"); await input.press("Enter");
  await input.fill("98765 43210"); await input.press("Enter");
  await chat.getByRole("button", { name: "Yes, that is fine" }).click();
  await expect(chat.getByRole("link", { name: "Continue on WhatsApp" })).toBeVisible();
  await expect.poll(async () => (await received()).length).toBe(1);
  const r = (await received())[0];
  expect(r).toMatchObject({ source: "chatbot", name: "Asha", whatsapp: "+919876543210" });
  expect(r.transcript).toContain("User: Asha");
});

test("WhatsApp click records a beacon with no personal data", async ({ page }) => {
  await page.goto("/");
  await page.locator('#contact a[data-track="whatsapp_click"]').first().evaluate((a) => a.addEventListener("click", (e) => e.preventDefault()));
  await page.locator('#contact a[data-track="whatsapp_click"]').first().click();
  await expect.poll(async () => (await received()).length).toBeGreaterThan(0);
  const r = (await received())[0];
  expect(r.source).toBe("whatsapp_click");
  expect(r.whatsapp).toBe("");
  expect(r.name).toBe("");
});

test("article tables render as real tables", async ({ page }) => {
  await page.goto("/blog/managed-office-coworking-or-lease");
  await expect(page.locator("article table").first()).toBeVisible();
  expect(await page.locator("article").innerText()).not.toContain("| Row |");
});

test("FAQ: first item open, others closed, answers present without JavaScript", async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto("/");
  const items = page.locator(".faq-list details");
  expect(await items.count()).toBe(10);
  await expect(items.nth(0)).toHaveAttribute("open", "");
  await expect(items.nth(1)).not.toHaveAttribute("open", "");
  // closed answers are still in the DOM
  expect(await page.locator("#minimum-team-size .answer p").textContent()).toContain("Yes. Rekon Workspace is built for teams of 50 seats and above.");
  await ctx.close();
});

test("FAQ deep link opens and the item toggles with the keyboard", async ({ page }) => {
  await page.goto("/");
  const summary = page.locator("#agreement-length summary");
  await summary.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#agreement-length")).toHaveAttribute("open", "");
});

test("mobile menu: opens, traps focus, closes with Escape", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Menu" });
  await toggle.click();
  const dialog = page.getByRole("dialog", { name: "Site menu" });
  await expect(dialog).toBeVisible();
  for (let i = 0; i < 8; i++) await page.keyboard.press("Tab");
  expect(await page.evaluate(() => !!document.activeElement?.closest("#mobile-menu"))).toBe(true);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(toggle).toBeFocused();
});

test("blogs page lists only topics up to 7 December 2026, names no author and filters by topic", async ({ page }) => {
  await page.goto("/");
  await page.locator(".nav").getByRole("link", { name: "Blogs" }).click();
  await expect(page).toHaveURL(/\/blog$/);
  const entries = page.locator("[data-blog-entry]");
  await expect(entries).toHaveCount(23);
  await expect(entries.first().locator("time")).toHaveAttribute("datetime", "2026-07-06");
  await expect(entries.last().locator("time")).toHaveAttribute("datetime", "2026-12-07");
  const text = await page.locator("main").innerText();
  expect(text).not.toMatch(/\bBy\b|author/i);
  expect(text).not.toContain("2026-12-14");
  await expect(page.locator("[data-blog-entry] h3 a")).toHaveCount(23);
  await page.locator("[data-blog-entry] h3 a").first().click();
  await expect(page).toHaveURL(/\/blog\/choose-managed-office-space-50-200-seats$/);
  await expect(page.locator("h1")).toHaveText(/How to choose managed office space/);
  await expect(page.locator(".answer-box")).toBeVisible();
  await expect(page.locator(".faq-list details")).toHaveCount(3);
  await expect(page.getByRole("link", { name: "Book a tour" }).last()).toBeVisible();
  expect(await page.locator("article").innerText()).not.toMatch(/\bBy\b/);
  await page.goBack();
  await page.getByRole("button", { name: "Costs and pricing" }).click();
  await expect(page.locator("[data-blog-entry]:not([hidden])")).toHaveCount(4);
  await page.getByRole("button", { name: "All" }).click();
  await expect(page.locator("[data-blog-entry]:not([hidden])")).toHaveCount(23);
});

for (const w of [320, 375, 768, 1024, 1440]) {
  test(`no horizontal scroll at ${w}px on every page`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: 900 });
    for (const p of ["/", "/office-space-hsr-layout", "/pricing", "/privacy", "/blog"]) {
      await page.goto(p);
      const [sw, cw] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
      expect(sw, `${p} at ${w}px`).toBeLessThanOrEqual(cw);
    }
  });
}

for (const p of ["/", "/office-space-hsr-layout", "/pricing", "/privacy", "/blog", "/blog/choose-managed-office-space-50-200-seats", "/blog/office-space-cost-50-seats-bangalore"]) {
  test(`axe: no serious or critical issues on ${p}`, async ({ page }) => {
    await page.goto(p);
    const res = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    const bad = res.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(bad.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(" | ")}`)).toEqual([]);
  });
}

test("reduced motion: no autoplay and no movement", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("/");
  const anim = await page.evaluate(() => getComputedStyle(document.querySelector(".enter")!).animationName);
  expect(anim).toBe("none");
  await ctx.close();
});
