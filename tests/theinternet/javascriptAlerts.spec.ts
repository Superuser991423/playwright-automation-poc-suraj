import { test } from '@playwright/test';

import {
  JavaScriptAlertsPage,
} from '../../src/pages/theinternet/JavaScriptAlertsPage';

test.describe('The Internet - E1 JavaScript Alerts', () => {
  test(
    '@ui @regression E1_TC01 - Handle JavaScript Alert',
    async ({ page }) => {
      console.log('Starting E1_TC01');

      const alertsPage = new JavaScriptAlertsPage(page);

      await alertsPage.navigate();

      await alertsPage.acceptAlert();

      console.log(
        'E1_TC01 PASSED: JavaScript Alert accepted'
      );
    }
  );

  test(
    '@ui @regression E1_TC02 - Accept JavaScript Confirm',
    async ({ page }) => {
      console.log('Starting E1_TC02');

      const alertsPage = new JavaScriptAlertsPage(page);

      await alertsPage.navigate();

      await alertsPage.acceptConfirm();

      console.log(
        'E1_TC02 PASSED: JavaScript Confirm accepted'
      );
    }
  );

  test(
    '@ui @regression E1_TC03 - Cancel JavaScript Confirm',
    async ({ page }) => {
      console.log('Starting E1_TC03');

      const alertsPage = new JavaScriptAlertsPage(page);

      await alertsPage.navigate();

      await alertsPage.cancelConfirm();

      console.log(
        'E1_TC03 PASSED: JavaScript Confirm cancelled'
      );
    }
  );

  test(
    '@ui @regression E1_TC04 - Enter text in JavaScript Prompt',
    async ({ page }) => {
      console.log('Starting E1_TC04');

      const alertsPage = new JavaScriptAlertsPage(page);

      await alertsPage.navigate();

      await alertsPage.enterPromptText(
        'Hello Suraj'
      );

      console.log(
        'E1_TC04 PASSED: JavaScript Prompt submitted'
      );
    }
  );
});