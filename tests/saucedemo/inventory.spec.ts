import { test } from '@playwright/test';

import { LoginPage } from '../../src/pages/saucedemo/LoginPage';

import { InventoryPage } from '../../src/pages/saucedemo/InventoryPage';

test.describe('SauceDemo - C3 Product Inventory Validation', () => {

  // Login before every test
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
      'standard_user',
      'secret_sauce'
    );

    await loginPage.verifyLoginSuccess();

    console.log('C3 Test user logged in successfully');
  });

  test('@ui @regression C3_TC01 - Verify inventory page',
    async ({ page }) => {

      const inventoryPage = new InventoryPage(page);

      console.log('Starting C3_TC01');

      await inventoryPage.verifyInventoryPage();

      console.log(
        'C3_TC01 PASSED: Inventory page verified'
      );
    }
  );

  test('@ui @regression C3_TC02 - Verify product listing',
    async ({ page }) => {

      const inventoryPage = new InventoryPage(page);

      console.log('Starting C3_TC02');

      await inventoryPage.verifyProductListing();

      console.log(
        'C3_TC02 PASSED: Product listing verified'
      );
    }
  );

  test('@ui @regression C3_TC03 - Verify product names',
    async ({ page }) => {

      const inventoryPage = new InventoryPage(page);

      console.log('Starting C3_TC03');

      await inventoryPage.verifyProductNames();

      console.log(
        'C3_TC03 PASSED: Product names verified'
      );
    }
  );

  test('@ui @regression C3_TC04 - Verify product prices',
    async ({ page }) => {

      const inventoryPage = new InventoryPage(page);

      console.log('Starting C3_TC04');

      await inventoryPage.verifyProductPrices();

      console.log(
        'C3_TC04 PASSED: Product prices verified'
      );
    }
  );

  test('@ui @regression C3_TC05 - Verify product details navigation',
    async ({ page }) => {

      const inventoryPage = new InventoryPage(page);

      console.log('Starting C3_TC05');

      // Step 1: Verify inventory
      await inventoryPage.verifyInventoryPage();

      // Step 2: Open first product
      const productName =
        await inventoryPage.openFirstProduct();

      // Step 3: Verify product details
      await inventoryPage.verifyProductDetails(
        productName
      );

      // Step 4: Navigate back
      await inventoryPage.backToProducts();

      console.log(
        'C3_TC05 PASSED: Product details navigation successful'
      );
    }
  );

});