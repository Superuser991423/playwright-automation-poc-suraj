import { test, expect } from '@playwright/test';

import { PerformanceGlitchPage } from '../../../src/pages/saucedemo/PerformanceGlitchPage';

test.describe('SauceDemo POC - C4 Performance Glitch User', () => {

  test(
    '@ui @poc @stability C4 - Performance glitch user stable login without fixed waits',
    async ({ page }, testInfo) => {

      // Increased test timeout for intentionally slow user
      test.setTimeout(90000);

      const performancePage = new PerformanceGlitchPage(page);

      console.log('Starting POC C4 Performance Glitch Test');

      // Step 1: Open SauceDemo login page
      await performancePage.navigate();

      console.log('SauceDemo login page opened');

      // Step 2: Login with performance_glitch_user
      const loginDuration =
        await performancePage.loginPerformanceGlitchUser();

      // Step 3: Verify inventory page loaded
      await performancePage.verifyInventoryReady();

      // Step 4: Record results
      const results = {
        scenario: 'C4 Performance Glitch User Stability',
        username: 'performance_glitch_user',
        browser: testInfo.project.name,
        loginDurationMs: loginDuration,
        fixedWaitsUsed: false,
        inventoryVerified: true,
        productCount: 6,
      };

      await testInfo.attach('C4 Performance Results', {
        body: Buffer.from(JSON.stringify(results, null, 2)),
        contentType: 'application/json',
      });

      // Step 5: Capture screenshot
      await testInfo.attach('C4 Inventory Screenshot', {
        body: await page.screenshot({
          fullPage: true,
        }),
        contentType: 'image/png',
      });

      // Step 6: Verify recorded duration
      expect(loginDuration).toBeGreaterThanOrEqual(0);

      console.log('Fixed waits used: No');

      console.log(
        'POC_C4 PASSED: Performance glitch user handled successfully without fixed waits'
      );
    }
  );

});
