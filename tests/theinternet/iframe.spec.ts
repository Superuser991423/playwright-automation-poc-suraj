import { test } from '@playwright/test';

import {
  IFramePage,
} from '../../src/pages/theinternet/IFramePage';

test.describe('The Internet - E2 iFrame Validation', () => {
  test(
    '@ui @regression E2_TC01 - Verify iFrame editor content',
    async ({ page }) => {
      console.log('Starting E2_TC01');

      const iframePage = new IFramePage(page);

      await iframePage.navigate();

      await iframePage.verifyEditorVisible();

      await iframePage.verifyInitialText();

      console.log(
        'E2_TC01 PASSED: iFrame editor content verified'
      );
    }
  );

  test(
    '@ui @regression E2_TC02 - Update text inside iFrame',
    async ({ page }) => {
      console.log('Starting E2_TC02');

      const iframePage = new IFramePage(page);

      await iframePage.navigate();

      await iframePage.verifyEditorVisible();

      await iframePage.updateEditorText(
        'Hello Suraj - Playwright TypeScript Automation'
      );

      await iframePage.verifyUpdatedText(
        'Hello Suraj - Playwright TypeScript Automation'
      );

      console.log(
        'E2_TC02 PASSED: iFrame text updated successfully'
      );
    }
  );
});