import {
  Page,
  Locator,
  expect,
} from '@playwright/test';

export class DynamicLoadingPage {
  readonly page: Page;

  readonly startButton: Locator;
  readonly loadingIndicator: Locator;
  readonly resultText: Locator;

  constructor(page: Page) {
    this.page = page;

    this.startButton = page.getByRole('button', {
      name: 'Start',
    });

    this.loadingIndicator = page.locator('#loading');

    this.resultText = page.locator('#finish h4');
  }

  // Step 1: Open Example 1
  async openHiddenElementExample(): Promise<void> {
    await this.navigateToExample(1);

    console.log('Dynamic Loading Example 1 opened');
  }

  // Step 2: Open Example 2
  async openRenderedElementExample(): Promise<void> {
    await this.navigateToExample(2);

    console.log('Dynamic Loading Example 2 opened');
  }

  // Reusable navigation method
  private async navigateToExample(
    exampleNumber: 1 | 2
  ): Promise<void> {
    const baseUrl = process.env.THEINTERNET_BASE_URL;

    if (!baseUrl) {
      throw new Error(
        'THEINTERNET_BASE_URL is missing from .env'
      );
    }

    await this.page.goto(
      `${baseUrl.replace(/\/$/, '')}/dynamic_loading/${exampleNumber}`
    );

    await expect(
      this.page.getByRole('heading', {
        name: 'Dynamically Loaded Page Elements',
      })
    ).toBeVisible();

    await expect(this.startButton).toBeVisible();
  }

  // Step 3: Verify hidden element
  async verifyElementInitiallyHidden(): Promise<void> {
    await expect(this.resultText).toBeAttached();

    await expect(this.resultText).toBeHidden();

    console.log('Element initially hidden');
  }

  // Step 4: Verify element does not exist
  async verifyElementInitiallyAbsent(): Promise<void> {
    await expect(this.resultText).toHaveCount(0);

    console.log('Element initially absent from DOM');
  }

  // Step 5: Start dynamic loading
  async startLoading(): Promise<void> {
    await expect(this.startButton).toBeEnabled();

    await this.startButton.click();

    await expect(this.loadingIndicator).toBeVisible();

    console.log('Dynamic loading started');
  }

  // Step 6: Verify loaded content
  async verifyLoadedContent(): Promise<void> {
    await expect(this.resultText).toBeVisible({
      timeout: 15000,
    });

    await expect(this.resultText).toHaveText(
      'Hello World!'
    );

    await expect(this.loadingIndicator).toBeHidden();

    console.log('Dynamic content loaded successfully');
  }
}