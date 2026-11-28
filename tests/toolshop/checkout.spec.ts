import { test } from '@playwright/test';
import { CheckoutPage } from '../../src/pages/toolshop/CheckoutPage';

test.describe('Toolshop - A6 Full Checkout Functionality', () => {

  test(
    '@ui @e2e A6 Complete checkout as Guest and verify confirmation',
    async ({ page }) => {

      const checkoutPage = new CheckoutPage(page);

      // Step 1: Open Toolshop
      await checkoutPage.navigate();

      // Step 2: Select Combination Pliers
      await checkoutPage.selectProduct('Combination Pliers');

      // Step 3: Add product to cart
      await checkoutPage.addProductToCart();

      // Step 4: Open cart
      await checkoutPage.openCart();

      // Step 5: Proceed to checkout
      await checkoutPage.proceedToCheckout();

      // Step 6: Continue as Guest
      await checkoutPage.continueAsGuest();

      // Step 7: Fill billing address
      await checkoutPage.fillBillingAddress();

      // Step 8: Fill Bank Transfer details
      await checkoutPage.fillPaymentDetails();

      // Step 9: Verify payment successful
      await checkoutPage.checkPayment();

      // Step 10: Confirm order
      await checkoutPage.confirmOrder();

      // Step 11: Verify invoice confirmation
      await checkoutPage.verifyOrderConfirmation();

      console.log('A6 Full Checkout Validation: PASSED');
    }
  );
});