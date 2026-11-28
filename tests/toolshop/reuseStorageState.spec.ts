import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/toolshop/LoginPage';

const STORAGE_STATE_PATH = 'playwright/.auth/toolshop-a2.json';

// Reuse authenticated state saved by loginStorageState.spec.ts
test.use({
  storageState: STORAGE_STATE_PATH,
});

test('@ui @auth A2 Reuse Saved Storage State', async ({ page }) => {
  // Step 1: Validate base URL
  const baseUrl = process.env.TOOLSHOP_BASE_URL;

  if (!baseUrl) {
    throw new Error('TOOLSHOP_BASE_URL is missing from .env');
  }

  // Step 2: Initialize Login Page Object
  const loginPage = new LoginPage(page);

  // Step 3: Open account page directly using saved session
  await page.goto(`${baseUrl.replace(/\/$/, '')}/account`);

  // Step 4: Verify authenticated account page
  await loginPage.verifyLoginSuccess();

  // Step 5: Verify no redirect to login
  await expect(page).not.toHaveURL(/auth\/login/);

  console.log('A2 Storage State Reuse: PASSED');
  console.log('Saved session reused successfully!');
  console.log('No additional login required.');
});