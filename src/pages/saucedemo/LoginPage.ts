import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;

  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  readonly inventoryContainer: Locator;
  readonly productNames: Locator;

  constructor(page: Page) {
    this.page = page;

    // Login page locators
    this.usernameInput = page.getByTestId('username');

    this.passwordInput = page.getByTestId('password');

    this.loginButton = page.getByTestId('login-button');

    // Inventory page locators
    this.inventoryContainer = page.getByTestId(
      'inventory-container'
    );

    this.productNames = page.getByTestId(
      'inventory-item-name'
    );
  }

  // Step 1: Navigate to SauceDemo
  async navigate(): Promise<void> {
    const baseUrl = process.env.SAUCEDEMO_BASE_URL;

    if (!baseUrl) {
      throw new Error(
        'SAUCEDEMO_BASE_URL is missing from .env'
      );
    }

    await this.page.goto(baseUrl);

    await expect(this.usernameInput).toBeVisible({
      timeout: 15000,
    });

    await expect(this.passwordInput).toBeVisible();

    await expect(this.loginButton).toBeVisible();

    console.log('SauceDemo login page opened');
  }

  // Step 2: Login using credentials
  async login(
    username: string,
    password: string
  ): Promise<void> {
    await this.usernameInput.fill(username);

    await this.passwordInput.fill(password);

    await expect(this.usernameInput).toHaveValue(username);

    await expect(this.passwordInput).toHaveValue(password);

    await this.loginButton.click();

    console.log('Login button clicked');
  }

  // Step 3: Verify successful login
  async verifyLoginSuccess(): Promise<void> {
    await expect(this.page).toHaveURL(/inventory\.html/, {
      timeout: 15000,
    });

    await expect(this.inventoryContainer).toBeVisible();

    await expect(this.productNames.first()).toBeVisible();

    const productCount = await this.productNames.count();

    expect(productCount).toBeGreaterThan(0);

    console.log('Inventory page opened');
    console.log('Products displayed:', productCount);

    console.log('C1 Login Validation: PASSED');
  }
}