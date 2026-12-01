import { test } from '@playwright/test';

import { LoginPage } from '../../src/pages/saucedemo/LoginPage';

import { SortingPage } from '../../src/pages/saucedemo/SortingPage';

test.describe('SauceDemo - C4 Product Sorting Validation', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
      'standard_user',
      'secret_sauce'
    );

    await loginPage.verifyLoginSuccess();

    console.log('C4 Test user logged in successfully');
  });

  test('@ui @regression C4_TC01 - Sort products by Name A to Z',
    async ({ page }) => {

      const sortingPage = new SortingPage(page);

      console.log('Starting C4_TC01');

      await sortingPage.verifySortingPage();

      await sortingPage.selectSortingOption('az');

      await sortingPage.verifyNameAscending();

      console.log(
        'C4_TC01 PASSED: Products sorted by Name A to Z'
      );
    }
  );

  test('@ui @regression C4_TC02 - Sort products by Name Z to A',
    async ({ page }) => {

      const sortingPage = new SortingPage(page);

      console.log('Starting C4_TC02');

      await sortingPage.verifySortingPage();

      await sortingPage.selectSortingOption('za');

      await sortingPage.verifyNameDescending();

      console.log(
        'C4_TC02 PASSED: Products sorted by Name Z to A'
      );
    }
  );

  test('@ui @regression C4_TC03 - Sort products by Price Low to High',
    async ({ page }) => {

      const sortingPage = new SortingPage(page);

      console.log('Starting C4_TC03');

      await sortingPage.verifySortingPage();

      await sortingPage.selectSortingOption('lohi');

      await sortingPage.verifyPriceAscending();

      console.log(
        'C4_TC03 PASSED: Products sorted by Price Low to High'
      );
    }
  );

  test('@ui @regression C4_TC04 - Sort products by Price High to Low',
    async ({ page }) => {

      const sortingPage = new SortingPage(page);

      console.log('Starting C4_TC04');

      await sortingPage.verifySortingPage();

      await sortingPage.selectSortingOption('hilo');

      await sortingPage.verifyPriceDescending();

      console.log(
        'C4_TC04 PASSED: Products sorted by Price High to Low'
      );
    }
  );

});