import { test } from '@playwright/test';

import { RegisterPage } from '../../src/pages/conduit/RegisterPage';

import { InvalidLoginPage } from '../../src/pages/conduit/InvalidLoginPage';

test.describe('Conduit - B3 Invalid Login Validation', () => {

  test(
    '@ui @negative B3_TC01 - Login with wrong password',
    async ({ page, browser }) => {

      const uniqueId = `${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}`;

      const username = `qa-b3-${uniqueId}`;
      const email = `qa-b3-${uniqueId}@example.com`;
      const password = `Test@${uniqueId}Aa1`;

      // Precondition: Register a valid test user
      const registerPage = new RegisterPage(page);

      await registerPage.navigate();

      await registerPage.openRegistrationPage();

      await registerPage.fillRegistrationForm(
        username,
        email,
        password
      );

      await registerPage.submitRegistration();

      await registerPage.verifyRegistrationSuccess(username);

      // Fresh browser context without login session
      const context = await browser.newContext();

      try {
        const loginTab = await context.newPage();

        const invalidLoginPage = new InvalidLoginPage(loginTab);

        await invalidLoginPage.navigate();

        await invalidLoginPage.openLoginPage();

        await invalidLoginPage.submitInvalidCredentials(
          email,
          'WrongPassword@123'
        );

        await invalidLoginPage.verifyAuthenticationRejected();

        console.log('B3_TC01 PASSED: Wrong password rejected');

      } finally {
        await context.close();
      }
    }
  );

  test(
    '@ui @negative B3_TC02 - Login with unregistered email',
    async ({ page }) => {

      const invalidLoginPage = new InvalidLoginPage(page);

      const email = `unknown-${Date.now()}@example.com`;

      await invalidLoginPage.navigate();

      await invalidLoginPage.openLoginPage();

      await invalidLoginPage.submitInvalidCredentials(
        email,
        'Test@123456'
      );

      await invalidLoginPage.verifyAuthenticationRejected();

      console.log('B3_TC02 PASSED: Unregistered email rejected');
    }
  );

  test(
    '@ui @negative B3_TC03 - Empty login fields validation',
    async ({ page }) => {

      const invalidLoginPage = new InvalidLoginPage(page);

      await invalidLoginPage.navigate();

      await invalidLoginPage.openLoginPage();

      await invalidLoginPage.verifyEmptyFieldsValidation();

      console.log('B3_TC03 PASSED: Required fields validated');
    }
  );

  test(
    '@ui @negative B3_TC04 - Invalid email format validation',
    async ({ page }) => {

      const invalidLoginPage = new InvalidLoginPage(page);

      await invalidLoginPage.navigate();

      await invalidLoginPage.openLoginPage();

      await invalidLoginPage.verifyInvalidEmailFormat();

      console.log('B3_TC04 PASSED: Invalid email format detected');
    }
  );

});