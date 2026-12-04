import "dotenv/config";
import { defineConfig, devices } from "@playwright/test";
import { getEnvironment } from "./core/api/config/environments";

const api = getEnvironment();
const web = {
  baseURL: process.env.SAUCEDEMO_BASE_URL || "https://www.saucedemo.com",
  trace: "on-first-retry" as const,
  screenshot: "only-on-failure" as const,
};

export default defineConfig({
  globalTimeout: 60 * 60 * 1000,
  forbidOnly: !!process.env.CI,
  reporter: [["list"], ["html", { open: "never" }]],
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 4 : 2,
  projects: [
    {
      name: "api-tests",
      testDir: "./tests/api",
      timeout: api.timeouts,
      use: {
        baseURL: api.baseUrl,
        extraHTTPHeaders: api.apiKey ? { "x-api-key": api.apiKey } : {},
      },
    },
    {
      name: "chromium",
      testDir: "./tests/web",
      use: { ...devices["Desktop Chrome"], ...web },
    },
    {
      name: "firefox",
      testDir: "./tests/web",
      use: { ...devices["Desktop Firefox"], ...web },
    },
    {
      name: "webkit",
      testDir: "./tests/web",
      use: { ...devices["Desktop Safari"], ...web },
    },
    {
      name: "examples",
      testDir: "./tests/examples",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
