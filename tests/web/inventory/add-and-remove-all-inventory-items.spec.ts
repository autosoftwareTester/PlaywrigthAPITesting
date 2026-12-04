import { test, expect } from "../../fixtures/web";

test.describe("Inventory", () => {
  test.beforeEach(async ({ page, loginPage }) => {
    await page.goto("/");
    await loginPage.loginAsStandardUser();
  });

  test("Add and remove all inventory items", async ({ page }) => {
    const addButtons = page.getByRole("button", {
      name: "Add to cart",
    });
    for (let i = 0; i < 6; i++) {
      await addButtons.first().click();
    }
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText(
      "6",
    );

    // 2. Remove every item.
    const removeButtons = page.getByRole("button", { name: "Remove" });
    for (let i = 0; i < 6; i++) {
      await removeButtons.first().click();
    }
    await expect(page.getByRole("button", { name: "Add to cart" })).toHaveCount(
      6,
    );
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(
      0,
    );

    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(0);
  });
});
