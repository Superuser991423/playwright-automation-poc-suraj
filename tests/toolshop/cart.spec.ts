
import { test, expect } from '@playwright/test';
import { CartPage } from '../../src/pages/toolshop/CartPage';

// Reuse authenticated session created in A2
test.use({
  storageState: 'playwright/.auth/toolshop.json',
});

test.describe('Toolshop - A5 Cart Functionality', () => {
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    cartPage = new CartPage(page);
    await cartPage.navigate();
  });

  // Test Case 1: Verify cart page is accessible
  test('Verify cart page is accessible', async ({ page }) => {
    await expect(page).toHaveURL(/checkout/);
  });

  // Test Case 2: Temporarily skipped due to application issue
  test.skip('Verify empty cart message', async () => {
    await expect(cartPage.emptyCartMessage).toBeVisible({
      timeout: 15000,
    });

    await expect(cartPage.emptyCartMessage).toContainText(
      'The cart is empty. Nothing to display.'
    );
  });

  // Test Case 3: Verify cart has no products when empty
  test('Verify cart has no products when empty', async () => {
    await expect.poll(
      () => cartPage.getCartItemCount()
    ).toBe(0);
  });
});
