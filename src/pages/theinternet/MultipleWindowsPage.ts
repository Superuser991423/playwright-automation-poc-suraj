import {
  Page,
  Locator,
  expect,
} from '@playwright/test';

export class MultipleWindowsPage {
  readonly page: Page;

  readonly openWindowLink: Locator;
  readonly originalPageHeading: Locator;

  constructor(page: Page) {
    this.page = page;

    this.openWindowLink = page.getByRole('link', {
      name: 'Click Here',
    });

    this.originalPageHeading = page.getByRole('heading', {
      name: 'Opening a new window',
    });
  }

  // Step 1: Open Multiple Windows page
  async navigate(): Promise<void> {
    const baseUrl = process.env.THEINTERNET_BASE_URL;

    if (!baseUrl) {
      throw new Error(
        'THEINTERNET_BASE_URL is missing from .env'
      );
    }

    await this.page.goto(
      `${baseUrl.replace(/\/$/, '')}/windows`
    );

    await expect(
      this.originalPageHeading
    ).toBeVisible();

    await expect(
      this.openWindowLink
    ).toBeVisible();

    console.log('Multiple Windows page opened');
  }

  // Step 2: Open and capture new window
  async openNewWindow(): Promise<Page> {
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.openWindowLink.click(),
    ]);

    await newPage.waitForLoadState('domcontentloaded');

    console.log('New browser window opened');

    return newPage;
  }

  // Step 3: Verify new window
  async verifyNewWindow(
    newPage: Page
  ): Promise<void> {
    await expect(newPage).toHaveURL(
      /\/windows\/new$/
    );

    await expect(
      newPage.getByRole('heading', {
        name: 'New Window',
        exact: true,
      })
    ).toBeVisible();

    console.log('New window heading verified');
  }

  // Step 4: Close new window
  async closeNewWindow(
    newPage: Page
  ): Promise<void> {
    await newPage.close();

    expect(newPage.isClosed()).toBe(true);

    console.log('New browser window closed');
  }

  // Step 5: Verify original window
  async verifyOriginalWindow(): Promise<void> {
    expect(this.page.isClosed()).toBe(false);

    await expect(
      this.originalPageHeading
    ).toBeVisible();

    await expect(
      this.openWindowLink
    ).toBeVisible();

    console.log('Original browser window verified');
  }
}