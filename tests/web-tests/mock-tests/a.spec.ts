import { test, expect } from "@playwright/test";
import { ExcelUtils } from "../../../core/web/utils/excelUtils";

test.describe("Validate Login", async () => {
  const exelUtil = new ExcelUtils();
  const dataList: Record<string, unknown>[] = exelUtil.readExcel(
    "./test-data/loginData.xlsx",
    "loginDetails",
  );

  test.only("Validate Succesfull Login", async ({ page }) => {
      const data = dataList[0];
      if (data.run !== "no") {
        await page.goto("https://www.saucedemo.com/");
        await page.getByLabel("Username").fill(`${data.username}`);
        await page.getByLabel("Password").fill(`${data.password}`);
        await page.getByRole("button", { name: "Login" }).click();

        console.log(`${data.run}`);
        console.log(`${data.actual}`);
        expect.soft(`${data.actual}`).toBe("pass");
        await page
          .locator("xpath=(//div[@class='inventory_list'])")
          .filter({
            hasText: "Sauce Labs Bike Light",
          })
          .getByRole("button", { name: "Add to cart" })
          .nth(0)
          .click();
      }

  });
  test("Validate Successfull Login", async ({ page }) => {
    const exelUtil = new ExcelUtils();
    const dataList: Record<string, unknown>[] = exelUtil.readExcel(
      "./test-data/loginData.xlsx",
      "loginDetails",
    );

    for (const cell of dataList as any[]) {
      if (cell.run !== "no") {
        await page.goto("https://www.saucedemo.com/");
        await page.getByLabel("Username").fill(`${cell.username}`);
        await page.getByLabel("Password").fill(`${cell.password}`);
        await page.getByRole("button", { name: "Login" }).click();

        await page
          .locator("xpath=(//div[@class='inventory_list'])")
          .filter({
            hasText: "Sauce Labs Bike Light",
          })
          .getByRole("button", { name: "Add to cart" })
          .nth(0)
          .click();
      }
    }
  });
  });

  test("Validate Succesfull Login", async ({ page }) => {
    const exelUtil = new ExcelUtils();
    const dataList: Record<string, unknown>[] = exelUtil.readExcel(
      "./test-data/loginData.xlsx",
      "loginDetails",
    );

    for (const cell of dataList as any[]) {
      if (cell.run !== "no") {
        await page.goto("https://www.saucedemo.com/");
        await page.getByLabel("Username").fill(`${cell.username}`);
        await page.getByLabel("Password").fill(`${cell.password}`);
        await page.getByRole("button", { name: "Login" }).click();

        await page
          .locator("xpath=(//div[@class='inventory_list'])")
          .filter({
            hasText: "Sauce Labs Bike Light",
          })
          .getByRole("button", { name: "Add to cart" })
          .nth(0)
          .click();
      }
    }
  });