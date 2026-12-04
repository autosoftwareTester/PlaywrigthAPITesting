import { test, expect } from "@playwright/test";

test("SauceDemo planning seed", async ({ page }) => {
  await page.goto(process.env.SAUCEDEMO_BASE_URL || "https://www.saucedemo.com");
  await expect(page).toHaveTitle("Swag Labs");
});
