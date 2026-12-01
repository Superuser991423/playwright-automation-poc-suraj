import { Page, Locator, expect } from '@playwright/test';
import { LoginPage } from './LoginPage';

export class PerformanceGlitchPage extends LoginPage {
  readonly inventoryItems: Locator;
  readonly inventoryTitle: Locator;

  constructor(page: Page) {
    super(page);

    this.inventoryItems = page.getByTestId(
      'inventory-item'
    );

    this.inventoryTitle = page.getByTestId(
      'title'
    );
  }

  // Login and measure navigation time
  async loginPerformanceGlitchUser(): Promise<number> {
    const startTime = Date.now();

    await this.login(
      'performance_glitch_user',
      'secret_sauce'
    );

    // Wait for expected URL instead of fixed delay
    await expect(this.page).toHaveURL(
      /inventory\.html/,
      { timeout: 45000 }
    );

    const duration = Date.now() - startTime;

    console.log('Performance glitch user logged in');
    console.log('Login navigation duration:', duration, 'ms');

    return duration;
  }

  // Verify inventory is ready
  async verifyInventoryReady(): Promise<void> {
    await expect(this.inventoryContainer).toBeVisible({
      timeout: 30000,
    });

    await expect(this.inventoryTitle).toHaveText(
      'Products',
      { timeout: 30000 }
    );

    await expect(this.inventoryItems).toHaveCount(6, {
      timeout: 30000,
    });

    await expect(this.productNames).toHaveCount(6, {
      timeout: 30000,
    });

    console.log('Inventory page loaded successfully');
    console.log('All 6 products displayed');
    console.log('C4 Inventory Stability Validation: PASSED');
  }
}