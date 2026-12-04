import { test as base } from "@playwright/test";
import { LoginPage } from "../../core/web/pages/loginPage";

export const test = base.extend<{ loginPage: LoginPage }>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
});

export { expect } from "@playwright/test";
