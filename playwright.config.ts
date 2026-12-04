import { defineConfig, devices, PlaywrightTestConfig } from "@playwright/test";
import { getEnvironment } from "./core/api/config/environments";
import "dotenv/config";

const config: PlaywrightTestConfig = {
  globalTimeout: 60 * 60 * 1000,
  testDir: "./tests",
  timeout: process.env.CI ? 30_000 : getEnvironment().timeouts,
  reporter: "html",
  workers: process.env.CI ? 4 : 2,
  forbidOnly: !!process.env.CI,
  fullyParallel: false,
  retries: process.env.CI ? 2 : 0,
  use: {
    baseURL: getEnvironment().baseUrl,
    extraHTTPHeaders: {
      "Content-Type": "application/json",
      "x-api-key": "",
      Authorization: "Bearer <token>",
    },
    trace: "on-first-retry",
    video: "on",
  },
  projects: [
    {
      name: "api-tests",
      testMatch: "**/*.spec.ts",
      retries: getEnvironment().retries,
    },
    {
      name: 'setup',
      testMatch: "**/*.setup.ts",
      retries: getEnvironment().retries,
    },
    {
      name: "web-tests",
      testMatch: "**/*.spec.ts",
      retries: getEnvironment().retries,
    },
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },

    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },

    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },
  ],
};
export default config;

// export default defineConfig({
//   testDir: "./tests",
//   timeout: getEnvironment().timeouts,
//   /* Run tests in files in parallel */
//   fullyParallel: true,
//   /* Fail the build on CI if you accidentally left test.only in the source code. */
//   forbidOnly: !!process.env.CI,
//   /* Retry on CI only */
//   retries: process.env.CI ? 2 : 0,
//   /* Opt out of parallel tests on CI. */
//   workers: process.env.CI ? 4 : undefined,
//   /* Reporter to use. See https://playwright.dev/docs/test-reporters */
//   reporter: "html",
//   /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
//   use: {
//     /* Base URL to use in actions like `await page.goto('')`. */
//     baseURL: getEnvironment().baseUrl,
//     extraHTTPHeaders: {
//       "Content-Type": "application/json",
//       "x-api-key": "",
//     },
//     /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
//     trace: "on-first-retry",
//   },

//   /* Configure projects for major browsers */

//     projects: [
//       {
//         name: "chromium",
//         use: { ...devices["Desktop Chrome"] },
//       },

//       {
//         name: "firefox",
//         use: { ...devices["Desktop Firefox"] },
//       },

//       {
//         name: "webkit",
//         use: { ...devices["Desktop Safari"] },
//       },

//     /* Test against mobile viewports. */
//     // {
//     //   name: 'Mobile Chrome',
//     //   use: { ...devices['Pixel 5'] },
//     // },
//     // {
//     //   name: 'Mobile Safari',
//     //   use: { ...devices['iPhone 12'] },
//     // },

//     /* Test against branded browsers. */
//     // {
//     //   name: 'Microsoft Edge',
//     //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
//     // },
//     // {
//     //   name: 'Google Chrome',
//     //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
//     // },
//   ],

//   /* Run your local dev server before starting the tests */
//   // webServer: {
//   //   command: 'npm run start',
//   //   url: 'http://localhost:3000',
//   //   reuseExistingServer: !process.env.CI,
//   // },
// });
