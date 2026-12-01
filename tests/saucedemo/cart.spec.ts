import { test } from '@playwright/test';

import { LoginPage } from '../../src/pages/saucedemo/LoginPage';

import { CartPage } from '../../src/pages/saucedemo/CartPage';

test.describe('SauceDemo - C5 Add to Cart Functionality', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
      'standard_user',
      'secret_sauce'
    );

    await loginPage.verifyLoginSuccess();

    console.log('C5 Test user logged in successfully');
  });

  test('@ui @regression C5_TC01 - Add single product to cart',
    async ({ page }) => {

      const cartPage = new CartPage(page);

      console.log('Starting C5_TC01');

      await cartPage.verifyInventoryPage();

      await cartPage.addProductToCart(
        'Sauce Labs Backpack'
      );

      await cartPage.verifyCartBadge(1);

      console.log(
        'C5_TC01 PASSED: Single product added successfully'
      );
    }
  );

  test('@ui @regression C5_TC02 - Verify cart badge quantity',
    async ({ page }) => {

      const cartPage = new CartPage(page);

      console.log('Starting C5_TC02');

      await cartPage.verifyInventoryPage();

      await cartPage.addProductToCart(
        'Sauce Labs Backpack'
      );

      await cartPage.addProductToCart(
        'Sauce Labs Bike Light'
      );

      await cartPage.verifyCartBadge(2);

      console.log(
        'C5_TC02 PASSED: Cart badge quantity verified'
      );
    }
  );

  test('@ui @regression C5_TC03 - Verify product details in cart',
    async ({ page }) => {

      const cartPage = new CartPage(page);

      console.log('Starting C5_TC03');

      await cartPage.verifyInventoryPage();

      await cartPage.addProductToCart(
        'Sauce Labs Backpack'
      );

      await cartPage.verifyCartBadge(1);

      await cartPage.openCart();

      await cartPage.verifyCartItemCount(1);

      await cartPage.verifyProductInCart(
        'Sauce Labs Backpack'
      );

      await cartPage.verifyProductPrice(
        'Sauce Labs Backpack',
        '$29.99'
      );

      console.log(
        'C5_TC03 PASSED: Product details verified in cart'
      );
    }
  );

  test('@ui @regression C5_TC04 - Add multiple products to cart',
    async ({ page }) => {

      const cartPage = new CartPage(page);

      console.log('Starting C5_TC04');

      await cartPage.verifyInventoryPage();

      await cartPage.addProductToCart(
        'Sauce Labs Backpack'
      );

      await cartPage.addProductToCart(
        'Sauce Labs Bike Light'
      );

      await cartPage.verifyCartBadge(2);

      await cartPage.openCart();

      await cartPage.verifyCartItemCount(2);

      await cartPage.verifyProductInCart(
        'Sauce Labs Backpack'
      );

      await cartPage.verifyProductInCart(
        'Sauce Labs Bike Light'
      );

      console.log(
        'C5_TC04 PASSED: Multiple products added successfully'
      );
    }
  );

  test('@ui @regression C5_TC05 - Remove product from cart',
    async ({ page }) => {

      const cartPage = new CartPage(page);

      console.log('Starting C5_TC05');

      await cartPage.verifyInventoryPage();

      await cartPage.addProductToCart(
        'Sauce Labs Backpack'
      );

      await cartPage.verifyCartBadge(1);

      await cartPage.openCart();

      await cartPage.verifyProductInCart(
        'Sauce Labs Backpack'
      );

      await cartPage.removeProductFromCart(
        'Sauce Labs Backpack'
      );

      await cartPage.verifyProductRemoved(
        'Sauce Labs Backpack'
      );

      await cartPage.verifyCartItemCount(0);

      await cartPage.verifyCartBadge(0);

      console.log(
        'C5_TC05 PASSED: Product removed successfully'
      );
    }
  );

});