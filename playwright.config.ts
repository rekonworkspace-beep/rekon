import { defineConfig } from "@playwright/test";
import fs from "node:fs";

const chromium = fs.existsSync("/opt/pw-browsers/chromium") ? "/opt/pw-browsers/chromium" : undefined;

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  workers: 1,
  reporter: "list",
  globalSetup: "./tests/e2e/mock-webhook.ts",
  use: {
    baseURL: "http://127.0.0.1:3101",
    trace: "off",
    launchOptions: { executablePath: chromium, args: ["--no-sandbox"] },
  },
  webServer: {
    command: "npx next start -p 3101",
    url: "http://127.0.0.1:3101",
    reuseExistingServer: !process.env.CI,
    env: { SITE_ENV: "development", LEAD_WEBHOOK_URL: "http://127.0.0.1:4010/hook", NEXT_PUBLIC_WHATSAPP_NUMBER: "919000000000" },
    timeout: 60_000,
  },
});
