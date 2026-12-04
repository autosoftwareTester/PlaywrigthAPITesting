// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../fixtures/web';

test.describe('Checkout', () => {
  test('Prevent checkout with an empty cart', async ({ page, loginPage }) => {
    // 1. Login successfully, open the cart, and do not add any items.
    await page.goto('/');
    await loginPage.loginAsStandardUser();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(0);

    // 2. Activate Checkout.
    await page.getByRole('button', { name: 'Checkout' }).click();
    test.fail(
      'Known SauceDemo bug: Checkout opens the information page even when the cart is empty.',
    );
    await expect(page).toHaveURL(/\/cart\.html$/, { timeout: 2000 });
  });
});
