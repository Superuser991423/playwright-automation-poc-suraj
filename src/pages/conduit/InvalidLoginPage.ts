import { Page, Locator, expect } from '@playwright/test';
import { LoginPage } from './LoginPage';

export class InvalidLoginPage extends LoginPage {
  readonly loginErrors: Locator;

  constructor(page: Page) {
    super(page);

    // Server-side login validation errors
    this.loginErrors = page.locator('.error-messages li');
  }

  // Step 1: Submit invalid login credentials
  async submitInvalidCredentials(
    email: string,
    password: string
  ): Promise<void> {
    await expect(this.emailInput).toBeVisible();

    await this.emailInput.fill(email);

    await this.passwordInput.fill(password);

    await expect(this.signInButton).toBeEnabled();

    await this.signInButton.click();

    console.log('Invalid login credentials submitted');
  }

  // Step 2: Verify authentication rejected
  async verifyAuthenticationRejected(): Promise<void> {
    await expect(
      this.loginErrors.first()
    ).toBeVisible({
      timeout: 15000,
    });

    await expect(this.page).toHaveURL(/login/);

    await expect(this.emailInput).toBeVisible();

    const errorMessage =
      await this.loginErrors.first().innerText();

    console.log('Login rejected:', errorMessage);
  }

  // Step 3: Verify empty required fields
  async verifyEmptyFieldsValidation(): Promise<void> {
    // Keep both fields empty
    await this.emailInput.fill('');

    await this.passwordInput.fill('');

    // Verify fields are empty
    await expect(this.emailInput).toHaveValue('');

    await expect(this.passwordInput).toHaveValue('');

    // Application disables Sign in for empty fields
    await expect(this.signInButton).toBeDisabled();

    // User must remain on login page
    await expect(this.page).toHaveURL(/login/);

    console.log('Empty login fields verified');

    console.log('Sign in button correctly disabled');

    console.log(
      'B3_TC03 PASSED: Empty login fields validation'
    );
  }

  // Step 4: Verify invalid email format
  async verifyInvalidEmailFormat(): Promise<void> {
    await this.emailInput.fill('invalid-email-format');

    await this.passwordInput.fill('Test@123456');

    // Verify browser detects invalid email format
    const invalidEmail = await this.emailInput.evaluate(
      (element: HTMLInputElement) =>
        element.validity.typeMismatch
    );

    expect(invalidEmail).toBe(true);

    // User should remain on login page
    await expect(this.page).toHaveURL(/login/);

    console.log('Invalid email format detected');

    console.log(
      'B3_TC04 PASSED: Invalid email format validation'
    );
  }
}