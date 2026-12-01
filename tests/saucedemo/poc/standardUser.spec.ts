import { test } from '@playwright/test';

import { LoginPage } from '../../../src/pages/saucedemo/LoginPage';

import { CartPage } from '../../../src/pages/saucedemo/CartPage';

import { CheckoutPage } from '../../../src/pages/saucedemo/CheckoutPage';

test.describe('SauceDemo POC - C1 Standard User', () => {

  test(
    '@ui @poc @regression C1 - Standard user complete purchase flow',
    async ({ page }) => {

      const loginPage = new LoginPage(page);
      const cartPage = new CartPage(page);
      const checkoutPage = new CheckoutPage(page);

      console.log('Starting POC C1 Standard User Test');

      // Step 1: Open SauceDemo
      await loginPage.navigate();

      // Step 2: Login as standard_user
      await loginPage.login(
        'standard_user',
        'secret_sauce'
      );

      await loginPage.verifyLoginSuccess();

      console.log('C1: Standard user logged in');

      // Step 3: Add first product
      await cartPage.addProductToCart(
        'Sauce Labs Backpack'
      );

      // Step 4: Add second product
      await cartPage.addProductToCart(
        'Sauce Labs Bike Light'
      );

      // Step 5: Verify cart quantity
      await cartPage.verifyCartBadge(2);

      console.log('C1: Two products added');

      // Step 6: Open shopping cart
      await cartPage.openCart();

      await cartPage.verifyCartItemCount(2);

      // Step 7: Verify both products
      await cartPage.verifyProductInCart(
        'Sauce Labs Backpack'
      );

      await cartPage.verifyProductInCart(
        'Sauce Labs Bike Light'
      );

      // Step 8: Verify prices
      await cartPage.verifyProductPrice(
        'Sauce Labs Backpack',
        '$29.99'
      );

      await cartPage.verifyProductPrice(
        'Sauce Labs Bike Light',
        '$9.99'
      );

      console.log('C1: Cart products verified');

      // Step 9: Open checkout
      await checkoutPage.openCheckout();

      // Step 10: Enter customer information
      await checkoutPage.enterCustomerInformation(
        'Suraj',
        'Maurya',
        '160017'
      );

      // Step 11: Continue to overview
      await checkoutPage.continueToOverview();

      // Step 12: Verify products in order summary
      await checkoutPage.verifyOrderProduct(
        'Sauce Labs Backpack',
        '$29.99'
      );

      await checkoutPage.verifyOrderProduct(
        'Sauce Labs Bike Light',
        '$9.99'
      );

      // Step 13: Verify subtotal and total
      await checkoutPage.verifyOrderSummary(39.98);

      console.log('C1: Checkout overview verified');

      // Step 14: Complete purchase
      await checkoutPage.finishOrder();

      // Step 15: Verify confirmation
      await checkoutPage.verifyOrderConfirmation();

      console.log('C1: Order placed successfully');

      // Step 16: Return to products
      await checkoutPage.backToProducts();

      console.log(
        'POC_C1 PASSED: Standard user completed purchase successfully'
      );
    }
  );

});