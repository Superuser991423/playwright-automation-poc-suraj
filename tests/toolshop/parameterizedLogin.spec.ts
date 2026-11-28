import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/toolshop/LoginPage';

type LoginScenario = {
  id: string;
  description: string;
  emailType: 'valid' | 'invalid' | 'empty';
  passwordType: 'valid' | 'wrong' | 'empty';
  expectedResult: 'success' | 'rejected' | 'required' | 'invalidEmail';
};

const loginScenarios: LoginScenario[] = [
  {
    id: 'A8_TC01',
    description: 'Login with valid credentials',
    emailType: 'valid',
    passwordType: 'valid',
    expectedResult: 'success',
  },
  {
    id: 'A8_TC02',
    description: 'Login with wrong password',
    emailType: 'valid',
    passwordType: 'wrong',
    expectedResult: 'rejected',
  },
  {
    id: 'A8_TC03',
    description: 'Login with empty fields',
    emailType: 'empty',
    passwordType: 'empty',
    expectedResult: 'required',
  },
  {
    id: 'A8_TC04',
    description: 'Login with invalid email format',
    emailType: 'invalid',
    passwordType: 'wrong',
    expectedResult: 'invalidEmail',
  },
];

test.describe('Toolshop - A8 Parameterized Login', () => {
  let validEmail: string;
  let validPassword: string;

  // Register one user before running the scenarios
  test.beforeAll(async ({ request }) => {
    const apiUrl = process.env.TOOLSHOP_API_URL;

    if (!apiUrl) {
      throw new Error('TOOLSHOP_API_URL is missing from .env');
    }

    const uniqueId = `${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 8)}`;

    validEmail = `qa-a8-${uniqueId}@example.com`;
    validPassword = `Suraj!Qa#${Date.now()}x`;

    const userData = {
      first_name: 'Suraj',
      last_name: 'Maurya',
      email: validEmail,
      password: validPassword,
      dob: '2000-04-15',
      phone: '9876543210',
      address: {
        street: 'Test Street',
        city: 'Mohali',
        state: 'Punjab',
        country: 'India',
        postal_code: '160055',
      },
    };

    const response = await request.post(
      `${apiUrl.replace(/\/$/, '')}/users/register`,
      {
        data: userData,
      }
    );

    expect(response.status()).toBe(201);

    console.log('A8 Test user registered:', validEmail);
  });

  // Generate one test for each dataset
  for (const scenario of loginScenarios) {
    test(
      `@ui @data-driven ${scenario.id} - ${scenario.description}`,
      async ({ page }) => {
        const loginPage = new LoginPage(page);

        // Step 1: Open Toolshop
        await loginPage.navigate();

        // Step 2: Open login page
        await loginPage.openLoginPage();

        // Step 3: Prepare test data
        const email =
          scenario.emailType === 'valid'
            ? validEmail
            : scenario.emailType === 'invalid'
              ? 'invalid-email'
              : '';

        const password =
          scenario.passwordType === 'valid'
            ? validPassword
            : scenario.passwordType === 'wrong'
              ? 'WrongPassword123!'
              : '';

        // Step 4: Enter credentials
        await loginPage.emailInput.fill(email);
        await loginPage.passwordInput.fill(password);

        // Step 5: Validate according to scenario
        switch (scenario.expectedResult) {
          case 'success': {
            await loginPage.loginButton.click();

            await loginPage.verifyLoginSuccess();

            console.log(
              `${scenario.id} PASSED: Valid login successful`
            );

            break;
          }

          case 'rejected': {
            await loginPage.loginButton.click();

            // Wrong password must not open My Account
            await expect(page).not.toHaveURL(/\/account(?:\/|$)/);

            await expect(loginPage.loginButton).toBeVisible();

            console.log(
              `${scenario.id} PASSED: Wrong password did not log in`
            );

            break;
          }

          case 'required': {
            // Submit empty login form
            await loginPage.loginButton.click();

            // Required inputs should remain empty
            await expect(loginPage.emailInput).toHaveValue('');

            await expect(loginPage.passwordInput).toHaveValue('');

            // Verify login was not successful
            await expect(page).not.toHaveURL(/\/account(?:\/|$)/);

            console.log(
              `${scenario.id} PASSED: Empty fields rejected`
            );

            break;
          }

          case 'invalidEmail': {
            // Trigger email validation
            await loginPage.emailInput.blur();

            // Angular should mark invalid email
            await expect(loginPage.emailInput).toHaveClass(
              /ng-invalid/
            );

            await expect(page).not.toHaveURL(/\/account(?:\/|$)/);

            console.log(
              `${scenario.id} PASSED: Invalid email format detected`
            );

            break;
          }
        }
      }
    );
  }
});