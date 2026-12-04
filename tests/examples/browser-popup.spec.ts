import { test, expect } from "@playwright/test";

test("opens a link in a new tab", async ({ page }) => {
  await page.setContent('<a href="about:blank" target="_blank">Open tab</a>');
  const [popup] = await Promise.all([
    page.waitForEvent("popup"),
    page.getByRole("link", { name: "Open tab" }).click(),
  ]);

  await expect(popup).toHaveURL("about:blank");
});
