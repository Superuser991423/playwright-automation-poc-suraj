import { test } from '@playwright/test';

import { LoginPage } from '../../src/pages/saucedemo/LoginPage';

import { CartPage } from '../../src/pages/saucedemo/CartPage';

import { CheckoutPage } from '../../src/pages/saucedemo/CheckoutPage';

test.describe('SauceDemo - C6 Checkout Functionality', () => {

  // Fresh login and cart setup for every test
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const cartPage = new CartPage(page);

    await loginPage.navigate();

    await loginPage.login(
      'standard_user',
      'secret_sauce'
    );

    await loginPage.verifyLoginSuccess();

    await cartPage.addProductToCart(
      'Sauce Labs Backpack'
    );

    await cartPage.verifyCartBadge(1);

    await cartPage.openCart();

    await cartPage.verifyProductInCart(
      'Sauce Labs Backpack'
    );

    console.log('C6 Checkout test setup completed');
  });

  test('@ui @regression C6_TC01 - Open checkout page',
    async ({ page }) => {

      const checkoutPage = new CheckoutPage(page);

      console.log('Starting C6_TC01');

      await checkoutPage.openCheckout();

      console.log(
        'C6_TC01 PASSED: Checkout page opened successfully'
      );
    }
  );

  test('@ui @regression C6_TC02 - Enter valid customer information',
    async ({ page }) => {

      const checkoutPage = new CheckoutPage(page);

      console.log('Starting C6_TC02');

      await checkoutPage.openCheckout();

      await checkoutPage.enterCustomerInformation(
        'Suraj',
        'Maurya',
        '160017'
      );

      await checkoutPage.continueToOverview();

      console.log(
        'C6_TC02 PASSED: Valid customer information accepted'
      );
    }
  );

  test('@ui @regression C6_TC03 - Verify checkout order summary',
    async ({ page }) => {

      const checkoutPage = new CheckoutPage(page);

      console.log('Starting C6_TC03');

      await checkoutPage.openCheckout();

      await checkoutPage.enterCustomerInformation(
        'Suraj',
        'Maurya',
        '160017'
      );

      await checkoutPage.continueToOverview();

      await checkoutPage.verifyOrderProduct(
        'Sauce Labs Backpack',
        '$29.99'
      );

      await checkoutPage.verifyOrderSummary(29.99);

      console.log(
        'C6_TC03 PASSED: Order summary verified successfully'
      );
    }
  );

  test('@ui @regression C6_TC04 - Complete checkout successfully',
    async ({ page }) => {

      const checkoutPage = new CheckoutPage(page);

      console.log('Starting C6_TC04');

      await checkoutPage.openCheckout();

      await checkoutPage.enterCustomerInformation(
        'Suraj',
        'Maurya',
        '160017'
      );

      await checkoutPage.continueToOverview();

      await checkoutPage.verifyOrderProduct(
        'Sauce Labs Backpack',
        '$29.99'
      );

      await checkoutPage.verifyOrderSummary(29.99);

      await checkoutPage.finishOrder();

      await checkoutPage.verifyOrderConfirmation();

      console.log(
        'C6_TC04 PASSED: Checkout completed successfully'
      );
    }
  );

  test('@ui @regression C6_TC05 - Verify order confirmation and return home',
    async ({ page }) => {

      const checkoutPage = new CheckoutPage(page);

      console.log('Starting C6_TC05');

      await checkoutPage.openCheckout();

      await checkoutPage.enterCustomerInformation(
        'Suraj',
        'Maurya',
        '160017'
      );

      await checkoutPage.continueToOverview();

      await checkoutPage.verifyOrderProduct(
        'Sauce Labs Backpack',
        '$29.99'
      );

      await checkoutPage.verifyOrderSummary(29.99);

      await checkoutPage.finishOrder();

      await checkoutPage.verifyOrderConfirmation();

      await checkoutPage.backToProducts();

      console.log(
        'C6_TC05 PASSED: Order confirmation and navigation verified'
      );
    }
  );

});