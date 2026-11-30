import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;

  readonly signInLink: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Navigation
    this.signInLink = page.getByRole('link', {
      name: 'Sign in',
      exact: true,
    });

    // Login form
    this.emailInput = page.getByPlaceholder(
      'Email',
      { exact: true }
    );

    this.passwordInput = page.getByPlaceholder(
      'Password',
      { exact: true }
    );

    this.signInButton = page.getByRole('button', {
      name: 'Sign in',
      exact: true,
    });
  }

  // Step 1: Navigate to Conduit homepage
  async navigate(): Promise<void> {
    const baseUrl = process.env.CONDUIT_BASE_URL;

    if (!baseUrl) {
      throw new Error(
        'CONDUIT_BASE_URL is missing from .env'
      );
    }

    await this.page.goto(baseUrl);

    await expect(this.signInLink).toBeVisible({
      timeout: 20000,
    });

    console.log('Conduit homepage opened');
  }

  // Step 2: Open Sign In page
  async openLoginPage(): Promise<void> {
    await this.signInLink.click();

    await expect(this.page).toHaveURL(/login/);

    await expect(this.emailInput).toBeVisible({
      timeout: 10000,
    });

    await expect(this.passwordInput).toBeVisible();

    console.log('Login page opened');
  }

  // Step 3: Enter login credentials
  async login(
    email: string,
    password: string
  ): Promise<void> {
    await this.emailInput.fill(email);

    await this.passwordInput.fill(password);

    await expect(this.emailInput).toHaveValue(email);

    await expect(this.passwordInput).toHaveValue(password);

    await expect(this.signInButton).toBeEnabled();

    await this.signInButton.click();

    console.log('Login form submitted');
  }

  // Step 4: Verify successful login
  async verifyLoginSuccess(
    username: string
  ): Promise<void> {
    const profileLink = this.page.getByRole('link', {
      name: username,
      exact: true,
    });

    await expect(profileLink).toBeVisible({
      timeout: 20000,
    });

    await expect(this.page).not.toHaveURL(/login/);

    console.log('Logged-in username verified:', username);

    console.log('B2 Login Validation: PASSED');
  }
}