import { Page, Locator, expect } from '@playwright/test';

export class RegisterPage {
  readonly page: Page;

  // Navigation
  readonly signUpLink: Locator;

  // Registration form
  readonly usernameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly signUpButton: Locator;

  // Logged-in user verification
  readonly profileLink: (username: string) => Locator;

  constructor(page: Page) {
    this.page = page;

    // Sign Up navigation link
    this.signUpLink = page.getByRole('link', {
      name: 'Sign up',
      exact: true,
    });

    // Username field
    this.usernameInput = page.getByPlaceholder(
      'Username',
      { exact: true }
    );

    // Email field
    this.emailInput = page.getByPlaceholder(
      'Email',
      { exact: true }
    );

    // Password field
    this.passwordInput = page.getByPlaceholder(
      'Password',
      { exact: true }
    );

    // Submit button
    this.signUpButton = page.getByRole('button', {
      name: 'Sign up',
      exact: true,
    });

    // Profile navigation link
    this.profileLink = (username: string) =>
      page.getByRole('link', {
        name: username,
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

    await expect(this.signUpLink).toBeVisible({
      timeout: 20000,
    });

    console.log('Conduit homepage opened');
  }

  // Step 2: Open registration page
  async openRegistrationPage(): Promise<void> {
    await this.signUpLink.click();

    await expect(this.page).toHaveURL(/register/);

    await expect(this.usernameInput).toBeVisible({
      timeout: 10000,
    });

    await expect(this.emailInput).toBeVisible();

    await expect(this.passwordInput).toBeVisible();

    console.log('Registration page opened');
  }

  // Step 3: Enter registration details
  async fillRegistrationForm(
    username: string,
    email: string,
    password: string
  ): Promise<void> {
    await this.usernameInput.fill(username);

    await this.emailInput.fill(email);

    await this.passwordInput.fill(password);

    await expect(this.usernameInput).toHaveValue(username);

    await expect(this.emailInput).toHaveValue(email);

    await expect(this.passwordInput).toHaveValue(password);

    console.log('Registration details entered');
  }

  // Step 4: Submit registration
  async submitRegistration(): Promise<void> {
    await expect(this.signUpButton).toBeEnabled();

    await this.signUpButton.click();

    console.log('Registration submitted');
  }

  // Step 5: Verify successful registration
  async verifyRegistrationSuccess(
    username: string
  ): Promise<void> {
    await expect(
      this.profileLink(username)
    ).toBeVisible({
      timeout: 20000,
    });

    await expect(this.page).not.toHaveURL(/register/);

    console.log('New user registered:', username);

    console.log('B1 Registration Validation: PASSED');
  }
}