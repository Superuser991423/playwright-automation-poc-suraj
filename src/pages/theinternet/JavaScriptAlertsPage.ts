import { Page, Locator, expect } from '@playwright/test';

export class JavaScriptAlertsPage {
  readonly page: Page;

  readonly alertButton: Locator;
  readonly confirmButton: Locator;
  readonly promptButton: Locator;
  readonly resultText: Locator;

  constructor(page: Page) {
    this.page = page;

    this.alertButton = page.getByRole('button', {
      name: 'Click for JS Alert',
    });

    this.confirmButton = page.getByRole('button', {
      name: 'Click for JS Confirm',
    });

    this.promptButton = page.getByRole('button', {
      name: 'Click for JS Prompt',
    });

    this.resultText = page.locator('#result');
  }

  // Step 1: Open JavaScript Alerts page
  async navigate(): Promise<void> {
    const baseUrl = process.env.THEINTERNET_BASE_URL;

    if (!baseUrl) {
      throw new Error(
        'THEINTERNET_BASE_URL is missing from .env'
      );
    }

    await this.page.goto(
      `${baseUrl.replace(/\/$/, '')}/javascript_alerts`
    );

    await expect(
      this.page.getByRole('heading', {
        name: 'JavaScript Alerts',
      })
    ).toBeVisible();

    console.log('JavaScript Alerts page opened');
  }

  // Step 2: Accept JS Alert
  async acceptAlert(): Promise<void> {
    this.page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('alert');

      expect(dialog.message()).toBe(
        'I am a JS Alert'
      );

      await dialog.accept();
    });

    await this.alertButton.click();

    await expect(this.resultText).toHaveText(
      'You successfully clicked an alert'
    );

    console.log('JavaScript Alert accepted');
  }

  // Step 3: Accept JS Confirm
  async acceptConfirm(): Promise<void> {
    this.page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('confirm');

      await dialog.accept();
    });

    await this.confirmButton.click();

    await expect(this.resultText).toHaveText(
      'You clicked: Ok'
    );

    console.log('JavaScript Confirm accepted');
  }

  // Step 4: Cancel JS Confirm
  async cancelConfirm(): Promise<void> {
    this.page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('confirm');

      await dialog.dismiss();
    });

    await this.confirmButton.click();

    await expect(this.resultText).toHaveText(
      'You clicked: Cancel'
    );

    console.log('JavaScript Confirm cancelled');
  }

  // Step 5: Enter text in JS Prompt
  async enterPromptText(
    text: string
  ): Promise<void> {
    this.page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('prompt');

      await dialog.accept(text);
    });

    await this.promptButton.click();

    await expect(this.resultText).toHaveText(
      `You entered: ${text}`
    );

    console.log('JavaScript Prompt submitted');
  }
}