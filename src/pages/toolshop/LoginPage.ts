
import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly signInLink: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly pageTitle: Locator;

  constructor(page: Page) {
    this.page = page;

    this.signInLink = page.getByText('Sign in', {
      exact: true,
    });

    this.emailInput = page.getByTestId('email');

    this.passwordInput = page.getByTestId('password');

    this.loginButton = page.getByRole('button', {
      name: 'Login',
    });

    this.pageTitle = page.getByTestId('page-title');
  }

  async navigate(): Promise<void> {
    const baseUrl = process.env.TOOLSHOP_BASE_URL;

    if (!baseUrl) {
      throw new Error('TOOLSHOP_BASE_URL is missing from .env');
    }

    await this.page.goto(baseUrl);
  }

  async openLoginPage(): Promise<void> {
    await this.signInLink.click();
  }

  async login(
    email: string,
    password: string
  ): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async verifyLoginSuccess(): Promise<void> {
    await expect(this.pageTitle).toHaveText('My account');
  }
}
