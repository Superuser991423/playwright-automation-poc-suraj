import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/toolshop/LoginPage';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const STORAGE_STATE_PATH = 'playwright/.auth/toolshop-a2.json';

test('@api @ui @auth A2 Login once and save storage state', async ({
  request,
  page,
}) => {
  // Step 1: Validate API configuration
  const apiUrl = process.env.TOOLSHOP_API_URL;

  if (!apiUrl) {
    throw new Error('TOOLSHOP_API_URL is missing from .env');
  }

  // Step 2: Generate unique user details
  const uniqueId = `${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 8)}`;

  const userData = {
    first_name: 'Suraj',
    last_name: 'Maurya',
    email: `qa-a2-${uniqueId}@example.com`,
    password: `Suraj!Qa#${Date.now()}x`,
    dob: '2000-04-15',
    phone: '9876543210',
    address: {
      street: 'Test Street',
      city: 'Mohali',
      state: 'Punjab',
      country: 'India',
      postal_code: '160055',
    },
  };

  // Step 3: Register user through API
  const response = await request.post(
    `${apiUrl.replace(/\/$/, '')}/users/register`,
    {
      data: userData,
    }
  );

  // Step 4: Verify registration
  expect(response.status()).toBe(201);

  const responseBody = await response.json();

  expect(responseBody.email).toBe(userData.email);

  console.log('A2 User registered:', userData.email);

  // Step 5: Initialize Login Page Object
  const loginPage = new LoginPage(page);

  // Step 6: Open Toolshop
  await loginPage.navigate();

  // Step 7: Open Login page
  await loginPage.openLoginPage();

  // Step 8: Login with registered user
  await loginPage.login(
    userData.email,
    userData.password
  );

  // Step 9: Verify successful login
  await loginPage.verifyLoginSuccess();

  console.log('A2 UI Login successful');

  // Step 10: Ensure auth folder exists
  await mkdir(path.dirname(STORAGE_STATE_PATH), {
    recursive: true,
  });

  // Step 11: Save authenticated browser state
  await page.context().storageState({
    path: STORAGE_STATE_PATH,
  });

  console.log('A2 Storage state saved successfully');
});