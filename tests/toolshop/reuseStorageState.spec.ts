
import { test, expect } from '@playwright/test';

const BASE_URL = process.env.TOOLSHOP_BASE_URL;

test.use({
  storageState: 'playwright/.auth/toolshop.json'
});

test('@ui @auth A2 Reuse Saved Storage State', async ({ page }) => {

  // Step 1: Validate environment configuration
  expect(BASE_URL, 'TOOLSHOP_BASE_URL must be configured').toBeTruthy();

  // Step 2: Open the account page using saved session
  await page.goto(`${BASE_URL}/account`);

  // Step 3: Verify that the user is already logged in
  await expect(
    page.locator('[data-test="page-title"]')
  ).toHaveText('My account');

  // Step 4: Verify that login page was not displayed
  await expect(page).not.toHaveURL(/auth\/login/);

  console.log('Saved session reused successfully!');
  console.log('No additional login required.');

});
