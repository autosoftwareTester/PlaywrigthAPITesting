import { test, expect, Locator } from "@playwright/test";

test.describe("Run All", async () => {
  test("@web test", async ({ page }) => {
    await page.goto("https://saucedemo.com");
    await page.locator("//*[@name='user-name']").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.getByRole("button", { name: "Login" }).click({ timeout: 2000 });
    //context.waitForEvent("page", { timeout: 20000 });

    await expect(page.locator("text='Swag Labs'")).toBeVisible({
      visible: true,
    });
    const locators: Array<Locator> = await page
      .locator("xpath=//button[contains(@id,'add-to-cart-sauce')]")
      .all();

    //  locators.at(1)

    for (let i = 1; i < locators.length; i++) {
      // page.waitForFunction()
      locators.at(i);
    }
    await page.locator("data-test=shopping-cart-link").click();
    await page.getByRole("button", { name: "Checkout" }).click();
    // const cdpSession = await context.newCDPSession(page);
    // cdpSession.send("Animation.enable");
  });

  test("opens a link in a new tab", async ({ page }) => {
    await page.setContent('<a href="about:blank" target="_blank">Open tab</a>');
    const [popup] = await Promise.all([
      page.waitForEvent("popup"),
      page.getByRole("link", { name: "Open tab" }).click(),
    ]);

    await expect(popup).toHaveURL("about:blank");
  });
});
