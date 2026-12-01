import { test } from '@playwright/test';

import {
  MultipleWindowsPage,
} from '../../src/pages/theinternet/MultipleWindowsPage';

test.describe('The Internet - E4 Multiple Windows', () => {
  test(
    '@ui @regression E4_TC01 - Open and verify new browser window',
    async ({ page }) => {
      console.log('Starting E4_TC01');

      const windowsPage = new MultipleWindowsPage(page);

      await windowsPage.navigate();

      const newPage = await windowsPage.openNewWindow();

      try {
        await windowsPage.verifyNewWindow(newPage);

        console.log(
          'E4_TC01 PASSED: New browser window verified'
        );
      } finally {
        if (!newPage.isClosed()) {
          await windowsPage.closeNewWindow(newPage);
        }
      }
    }
  );

  test(
    '@ui @regression E4_TC02 - Return to original window after closing new window',
    async ({ page }) => {
      console.log('Starting E4_TC02');

      const windowsPage = new MultipleWindowsPage(page);

      await windowsPage.navigate();

      const newPage = await windowsPage.openNewWindow();

      try {
        await windowsPage.verifyNewWindow(newPage);
      } finally {
        if (!newPage.isClosed()) {
          await windowsPage.closeNewWindow(newPage);
        }
      }

      await windowsPage.verifyOriginalWindow();

      console.log(
        'E4_TC02 PASSED: Original browser window verified'
      );
    }
  );
});