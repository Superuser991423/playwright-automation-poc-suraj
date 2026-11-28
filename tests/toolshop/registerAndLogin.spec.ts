
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/toolshop/LoginPage';

// A1 - Register user through API and login through UI
test('@api @ui A1 Register user through API and login through UI', async ({
  request,
  page,
}) => {

  // Step 1: Validate API configuration
  const API_URL = process.env.TOOLSHOP_API_URL;

  if (!API_URL) {
    throw new Error('TOOLSHOP_API_URL is missing from .env');
  }

  // Step 2: Generate unique test user details
  const timestamp = Date.now();

  const userData = {
    first_name: 'Test',
    last_name: 'Automation',
    email: `qa${timestamp}@example.com`,
    password: `QaTest!${timestamp}x`,
    dob: '1995-06-15',
    phone: '9000000000',
    address: {
      street: '123 Test Street',
      city: 'Mohali',
      state: 'Punjab',
      country: 'India',
      postal_code: '160001',
    },
  };

  // Step 3: Register user through API
  const response = await request.post(
    `${API_URL}/users/register`,
    {
      data: userData,
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );

  // Step 4: Verify registration status
  expect(response.status()).toBe(201);

  // Step 5: Validate registration response
  const responseBody = await response.json();

  expect(responseBody).toHaveProperty('id');
  expect(responseBody.id).toBeTruthy();
  expect(responseBody.email).toBe(userData.email);
  expect(responseBody.first_name).toBe(userData.first_name);
  expect(responseBody.last_name).toBe(userData.last_name);

  console.log('API Status:', response.status());
  console.log('User registered successfully:', userData.email);

  // Step 6: Initialize Login Page Object
  const loginPage = new LoginPage(page);

  // Step 7: Open Toolshop website
  await loginPage.navigate();

  // Step 8: Open login page
  await loginPage.openLoginPage();

  // Step 9: Login using newly registered user
  await loginPage.login(
    userData.email,
    userData.password
  );

  // Step 10: Verify successful login
  await loginPage.verifyLoginSuccess();

  console.log('UI Login successful:', userData.email);

});
