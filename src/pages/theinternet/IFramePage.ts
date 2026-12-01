import {
  Page,
  Locator,
  expect,
} from '@playwright/test';

export class IFramePage {
  readonly page: Page;
  readonly editor: Locator;

  constructor(page: Page) {
    this.page = page;

    // Locate text editor inside the iFrame
    this.editor = page
      .frameLocator('#mce_0_ifr')
      .locator('#tinymce');
  }

  // Step 1: Open iFrame page
  async navigate(): Promise<void> {
    const baseUrl = process.env.THEINTERNET_BASE_URL;

    if (!baseUrl) {
      throw new Error(
        'THEINTERNET_BASE_URL is missing from .env'
      );
    }

    await this.page.goto(
      `${baseUrl.replace(/\/$/, '')}/iframe`
    );

    await expect(
      this.page.getByRole('heading', {
        name: 'An iFrame containing the TinyMCE WYSIWYG Editor',
      })
    ).toBeVisible();

    console.log('iFrame page opened');
  }

  // Step 2: Verify editor is visible
  async verifyEditorVisible(): Promise<void> {
    await expect(this.editor).toBeVisible();

    console.log('iFrame editor is visible');
  }

  // Step 3: Verify initial text
  async verifyInitialText(): Promise<void> {
    await expect(this.editor).toContainText(
      'Your content goes here.'
    );

    console.log('Initial iFrame text verified');
  }

  // Step 4: Update editor text
  async updateEditorText(
    text: string
  ): Promise<void> {
    await expect(this.editor).toBeEditable();

    await this.editor.fill(text);

    console.log('iFrame editor text updated:', text);
  }

  // Step 5: Verify updated text
  async verifyUpdatedText(
    expectedText: string
  ): Promise<void> {
    await expect(this.editor).toHaveText(
      expectedText
    );

    console.log(
      'Updated iFrame text verified:',
      expectedText
    );
  }
}