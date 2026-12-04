import { resolve } from "node:path";
import { test, expect } from "../../fixtures/web";
import { ExcelUtils } from "../../../core/web/utils/excelUtils";

const rows = new ExcelUtils().readExcel(
  resolve(__dirname, "../../../test-data/loginData.xlsx"),
  "loginDetails",
);

test.describe("Spreadsheet-driven login", () => {
  for (const { username, password, run } of rows) {
    if (typeof username !== "string" || typeof password !== "string") {
      throw new Error("Each login row must contain a username and password.");
    }

    test(`login as ${username}`, async ({ page, loginPage }) => {
      test.skip(run === "no", "Disabled in the login workbook.");
      await page.goto("/");
      await loginPage.login(username, password);

      if (username === "locked_out_user") {
        await expect(page.locator('[data-test="error"]')).toContainText("locked out");
        return;
      }

      await expect(page.locator('[data-test="title"]')).toHaveText("Products");
    });
  }
});
