import { test } from '@playwright/test';

import { LoginPage } from '../../src/pages/saucedemo/LoginPage';

test.describe('SauceDemo - C1 Login Functionality', () => {

  test(
    '@ui @regression C1_TC01 - Login with valid credentials',
    async ({ page }) => {

      const loginPage = new LoginPage(page);

      // SauceDemo public demo credentials
      const username = 'standard_user';

      const password = 'secret_sauce';

      console.log('Starting C1 Login Test');

      // Step 1: Open SauceDemo
      await loginPage.navigate();

      // Step 2: Login
      await loginPage.login(
        username,
        password
      );

      // Step 3: Verify Inventory page
      await loginPage.verifyLoginSuccess();

      console.log('C1_TC01 PASSED: Valid login successful');
    }
  );

});