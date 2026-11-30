import { test } from '@playwright/test';

import { RegisterPage } from '../../src/pages/conduit/RegisterPage';

import { LoginPage } from '../../src/pages/conduit/LoginPage';

test.describe('Conduit - B2 User Login', () => {

  test(
    '@ui @regression B2_TC01 - Login with valid credentials',
    async ({ page, browser }) => {

      // Generate unique test user
      const uniqueId = `${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}`;

      const username = `qa-login-${uniqueId}`;

      const email = `qa-login-${uniqueId}@example.com`;

      const password = `Test@${uniqueId}Aa1`;

      console.log('Starting B2 Login Test');
      console.log('Test Username:', username);
      console.log('Test Email:', email);

      // Precondition: Register a new test user
      const registerPage = new RegisterPage(page);

      await registerPage.navigate();

      await registerPage.openRegistrationPage();

      await registerPage.fillRegistrationForm(
        username,
        email,
        password
      );

      await registerPage.submitRegistration();

      await registerPage.verifyRegistrationSuccess(
        username
      );

      console.log('B2 Test user registered successfully');

      // Create a completely fresh browser context.
      // This context does not share the registration session.
      const loginContext = await browser.newContext();

      try {
        const loginTab = await loginContext.newPage();

        const loginPage = new LoginPage(loginTab);

        // Step 1: Open Conduit homepage
        await loginPage.navigate();

        // Step 2: Open Sign In page
        await loginPage.openLoginPage();

        // Step 3: Login using registered credentials
        await loginPage.login(
          email,
          password
        );

        // Step 4: Verify successful login
        await loginPage.verifyLoginSuccess(
          username
        );

        console.log('B2_TC01 PASSED: Valid login successful');

      } finally {
        // Close only the browser context created by this test
        await loginContext.close();
      }
    }
  );

});
