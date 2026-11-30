import { test } from '@playwright/test';

import { RegisterPage } from '../../src/pages/conduit/RegisterPage';

test.describe('Conduit - B1 User Registration', () => {

  test(
    '@ui @regression B1_TC01 - Register new user successfully',
    async ({ page }) => {

      // Initialize Page Object
      const registerPage = new RegisterPage(page);

      // Generate unique test data
      const uniqueId = `${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}`;

      const username = `qa-suraj-${uniqueId}`;

      const email = `qa-suraj-${uniqueId}@example.com`;

      const password = `Test@${uniqueId}Aa1`;

      console.log('Starting B1 Registration Test');
      console.log('Test Username:', username);
      console.log('Test Email:', email);

      // Step 1: Navigate to Conduit
      await registerPage.navigate();

      // Step 2: Open registration page
      await registerPage.openRegistrationPage();

      // Step 3: Fill registration form
      await registerPage.fillRegistrationForm(
        username,
        email,
        password
      );

      // Step 4: Submit registration
      await registerPage.submitRegistration();

      // Step 5: Verify registration
      await registerPage.verifyRegistrationSuccess(
        username
      );

      console.log('B1_TC01 PASSED: User registration successful');
    }
  );

});