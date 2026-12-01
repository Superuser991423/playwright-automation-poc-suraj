import { test } from '@playwright/test';

import {
  DynamicLoadingPage,
} from '../../src/pages/theinternet/DynamicLoadingPage';

test.describe('The Internet - E3 Dynamic Loading', () => {
  test(
    '@ui @regression E3_TC01 - Verify hidden element becomes visible',
    async ({ page }) => {
      console.log('Starting E3_TC01');

      const dynamicPage = new DynamicLoadingPage(page);

      await dynamicPage.openHiddenElementExample();

      await dynamicPage.verifyElementInitiallyHidden();

      await dynamicPage.startLoading();

      await dynamicPage.verifyLoadedContent();

      console.log(
        'E3_TC01 PASSED: Hidden element displayed successfully'
      );
    }
  );

  test(
    '@ui @regression E3_TC02 - Verify dynamically rendered element',
    async ({ page }) => {
      console.log('Starting E3_TC02');

      const dynamicPage = new DynamicLoadingPage(page);

      await dynamicPage.openRenderedElementExample();

      await dynamicPage.verifyElementInitiallyAbsent();

      await dynamicPage.startLoading();

      await dynamicPage.verifyLoadedContent();

      console.log(
        'E3_TC02 PASSED: Dynamically rendered element verified'
      );
    }
  );
});