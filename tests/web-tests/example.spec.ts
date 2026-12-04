import { test, expect } from "../fixtures/test-fixtures";

test.describe("Run All Test ", () => {
  const url = "https://playwright.dev/";

  test("has title", async ({ page }) => {
    await page.goto(url, { waitUntil: "domcontentloaded" });
    await expect(page).toHaveTitle(/\bPlaywright$/);
  });

  test(
    "get started link",
    { tag: ["@smoke", "@sanity"] },
    async ({ page }) => {
      await page.goto(url, { waitUntil: "domcontentloaded" });

      // Click the get started link.
      await page.getByRole("link", { name: "Get started" }).click();
      await expect(page).toHaveURL(/\/docs\/intro\/?$/, { timeout: 15_000 });

      // Expects page to have a heading with the name of Installation.
      await expect(
        page.getByRole("heading", { name: "Installation", exact: true }),
      ).toBeVisible();
    },
  );
});
