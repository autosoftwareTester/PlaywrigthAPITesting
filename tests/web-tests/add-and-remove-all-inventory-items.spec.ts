import { test, expect, Page, Locator } from "@playwright/test"; // inside the TEST shelf
import { ExcelUtils } from "../../core/web/utils/excelUtils";

// // spec: specs/saucedemo-test-plan.md
// // seed: tests/seed.spec.ts

test.describe("@sprint1 Login Test", () => {
  // Arrange, Act, Assert pattern
  const testData = new ExcelUtils();
  const standardUserData = testData.readExcel(
    "test-data/loginData.xlsx",
    "loginDetails",
  );

  const objRow0 = standardUserData[0]; // first row/entry object of the Excel data
  const username = objRow0.username as string; // cast to string
  const password = objRow0.password as string;

  if (!standardUserData || typeof standardUserData[0].password !== "string") {
    throw new Error("Excel test data must include standard_user credentials.");
  }

  test.beforeEach(async ({ page }) => {
    await page.goto("https://www.saucedemo.com/", { waitUntil: "domcontentloaded" });
    await page.getByPlaceholder("Username").fill(username);
    await page.getByPlaceholder("Password").fill(password);

    await expect<Page>(page).toHaveTitle("Swag Labs");
    // await page.goto("https://www.saucedemo.com/");
    // await page.locator('[data-test="username"]').fill("standard_user");
    // await page.locator('[data-test="password"]').fill("secret_sauce");
    //  await page.getByRole("button", { name: "Login" }).click();

    // Assert
    await expect
      .soft<Locator>(page.getByPlaceholder("Username"))
      .toHaveValue("standard_user");
    await expect
      .soft<Locator>(page.getByPlaceholder("Password"))
      .toHaveValue("secret_sauce");
    await expect
      .soft<Locator>(page.getByPlaceholder("Password"))
      .not.toBeEmpty();
    await page.getByRole("button", { name: "Login" }).click();
  });

  test.afterEach(async ({ page }) => {
    await page.locator("//button[@id='react-burger-menu-btn']").click();
    await expect(page.locator("div[class='bm-menu']")).toBeVisible();
    //await page.locator("a[id='logout_sidebar_link']").click();

    await page
      .locator(".bm-item-list")
      .filter({
        hasText: "Logout",
      })
      .locator("//a[@id='logout_sidebar_link']")
      .click();

    await expect.soft<Locator>(page.getByPlaceholder("Username")).toBeVisible();
    await expect(page.getByText("Swag Labs")).toBeVisible();
    await page.close();
  });

  test("Add and remove all inventory items", async ({ page }) => {
    const addButtons: Locator = page.getByRole("button", {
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
