import { Page, Locator } from "@playwright/test";

export class WebHelper {
  // Functions for your tests

  // click on an element and wait for the page to load
  public static async clickAndWaitForPageLoad(
    page: Page,
    selector: string,
    timeout: number = 5000,
  ): Promise<void> {
    try {
      await page.click(selector, { timeout });
      await page.waitForLoadState("networkidle", { timeout });
    } catch (error) {
      throw new Error(
        `Failed to click on element with selector "${selector}" and wait for page load after ${timeout}ms: ${error}`,
      );
    }
  }
  public static async waitForElementToBePresent(
    page: Page,
    selector: string,
    timeout: number = 5000,
  ): Promise<void> {
    try {
      await page.waitForSelector(selector, { state: "attached", timeout });
    } catch (error) {
      throw new Error(
        `Element with selector "${selector}" was not present after ${timeout}ms: ${error}`,
      );
    }
  }

  public static async waitForElementToBeVisible(
    page: Page,
    selector: string,
    timeout: number = 5000,
  ): Promise<void> {
    try {
      await page.waitForSelector(selector, { state: "visible", timeout });
    } catch (error) {
      throw new Error(
        `Element with selector "${selector}" was not visible after ${timeout}ms: ${error}`,
      );
    }
  }

  public static async waitForElementToBeClickable(
    page: Page,
    selector: string,
    timeout: number = 5000,
  ): Promise<void> {
    try {
      await page.waitForSelector(selector, { state: "visible", timeout });
    } catch (error) {
      throw new Error(
        `Element with selector "${selector}" was not clickable after ${timeout}ms: ${error}`,
      );
    }
  }
}
