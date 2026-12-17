import { defineConfig } from "@playwright/test";
const baseURL = process.env.PLAYWRIGHT_BASE_URL || "http://127.0.0.1:3200";
export default defineConfig({
  testDir: "tests/e2e",
  timeout: 30000,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  use: {
    baseURL,
    channel: process.env.CI ? "chromium" : "chrome",
    trace: "on-first-retry",
    reducedMotion: "reduce",
  },
  webServer: process.env.PLAYWRIGHT_BASE_URL
    ? undefined
    : {
        command: "npm run start -- --port 3200",
        url: baseURL,
        reuseExistingServer: false,
      },
});
