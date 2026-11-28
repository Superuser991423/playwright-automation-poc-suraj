
import { test, expect } from '@playwright/test';
import { CartPage } from '../../src/pages/toolshop/CartPage';

// A5 does not require authentication.
// Use a fresh browser state to avoid previous cart data.
test.use({
  storageState: {
    cookies: [],
    origins: [],
  },
});

test.describe('Toolshop - A5 Cart Functionality', () => {

  test('@ui @regression A5 Add multiple products, change quantities and verify totals',
    async ({ page }) => {

      const cartPage = new CartPage(page);

      const firstProduct = 'Combination Pliers';
      const secondProduct = 'Pliers';

      // Step 1: Add first product
      await cartPage.addProductByName(firstProduct);

      // Step 2: Add second product
      await cartPage.addProductByName(secondProduct);

      // Step 3: Open cart
      await cartPage.navigate();

      // Step 4: Verify both products are in cart
      await cartPage.verifyProductInCart(firstProduct);
      await cartPage.verifyProductInCart(secondProduct);

      // Step 5: Verify cart contains two product rows
      await expect.poll(
        () => cartPage.getCartItemCount()
      ).toBe(2);

      // Step 6: Change first product quantity to 2
      await cartPage.updateProductQuantity(
        firstProduct,
        2
      );

      // Step 7: Change second product quantity to 3
      await cartPage.updateProductQuantity(
        secondProduct,
        3
      );

      // Step 8: Verify updated quantities
      await expect.poll(
        () => cartPage.getProductQuantity(firstProduct)
      ).toBe(2);

      await expect.poll(
        () => cartPage.getProductQuantity(secondProduct)
      ).toBe(3);

      // Step 9: Read product unit prices
      const firstPrice =
        await cartPage.getProductPriceCents(firstProduct);

      const secondPrice =
        await cartPage.getProductPriceCents(secondProduct);

      // Step 10: Calculate expected subtotals
      const expectedFirstSubtotal = firstPrice * 2;
      const expectedSecondSubtotal = secondPrice * 3;

      // Step 11: Verify first product subtotal
      await expect.poll(
        () => cartPage.getProductSubtotalCents(firstProduct)
      ).toBe(expectedFirstSubtotal);

      // Step 12: Verify second product subtotal
      await expect.poll(
        () => cartPage.getProductSubtotalCents(secondProduct)
      ).toBe(expectedSecondSubtotal);

      // Step 13: Calculate expected grand total
      const expectedGrandTotal =
        expectedFirstSubtotal + expectedSecondSubtotal;

      // Step 14: Verify cart grand total
      await expect.poll(
        () => cartPage.getCartTotalCents()
      ).toBe(expectedGrandTotal);

      console.log('First Product:', firstProduct);
      console.log('First Quantity:', 2);
      console.log('First Unit Price:', firstPrice / 100);
      console.log(
        'First Subtotal:',
        expectedFirstSubtotal / 100
      );

      console.log('Second Product:', secondProduct);
      console.log('Second Quantity:', 3);
      console.log('Second Unit Price:', secondPrice / 100);
      console.log(
        'Second Subtotal:',
        expectedSecondSubtotal / 100
      );

      console.log(
        'Expected Grand Total:',
        expectedGrandTotal / 100
      );

      console.log('A5 Cart Validation: PASSED');
    }
  );
});
