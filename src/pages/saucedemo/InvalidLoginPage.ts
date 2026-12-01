import { Page, Locator, expect } from '@playwright/test';
import { LoginPage } from './LoginPage';

export class InvalidLoginPage extends LoginPage {
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);

    this.errorMessage = page.getByTestId('error');
  }

  // Verify invalid credentials error
  async verifyInvalidCredentials(): Promise<void> {
    await expect(this.errorMessage).toBeVisible({
      timeout: 10000,
    });

    await expect(this.errorMessage).toContainText(
      'Username and password do not match any user in this service'
    );

    await this.verifyLoginRejected();

    console.log('Invalid credentials correctly rejected');
  }

  // Verify username required
  async verifyUsernameRequired(): Promise<void> {
    await expect(this.errorMessage).toBeVisible();

    await expect(this.errorMessage).toContainText(
      'Username is required'
    );

    await this.verifyLoginRejected();

    console.log('Username required validation passed');
  }

  // Verify password required
  async verifyPasswordRequired(): Promise<void> {
    await expect(this.errorMessage).toBeVisible();

    await expect(this.errorMessage).toContainText(
      'Password is required'
    );

    await this.verifyLoginRejected();

    console.log('Password required validation passed');
  }

  // Verify locked-out user
  async verifyLockedOutUser(): Promise<void> {
    await expect(this.errorMessage).toBeVisible({
      timeout: 10000,
    });

    await expect(this.errorMessage).toContainText(
      'Sorry, this user has been locked out.'
    );

    await this.verifyLoginRejected();

    console.log('Locked-out user correctly rejected');
  }

  // Verify user is not logged in
  private async verifyLoginRejected(): Promise<void> {
    await expect(this.page).not.toHaveURL(/inventory\.html/);

    await expect(this.inventoryContainer).not.toBeVisible();

    await expect(this.usernameInput).toBeVisible();
  }
}