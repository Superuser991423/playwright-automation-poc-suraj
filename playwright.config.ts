
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// Load environment variables from .env file
dotenv.config({ path: path.resolve(__dirname, '.env') });

export default defineConfig({
  // Test files location
  testDir: './tests',

  // Run test files in parallel
  fullyParallel: true,

  // Prevent test.only from being committed in CI
  forbidOnly: !!process.env.CI,

  // Retry failed tests only in CI
  retries: process.env.CI ? 2 : 0,

  // Use one worker in CI
  workers: process.env.CI ? 1 : undefined,

  // Generate HTML test report
  reporter: 'html',

  // Shared settings for all browser projects
  use: {
    // Use data-test as the test ID attribute
    testIdAttribute: 'data-test',

    // Capture trace on the first retry
    trace: 'on-first-retry',

    // Capture screenshot when a test fails
    screenshot: 'only-on-failure',

    // Record video when a test fails
    video: 'retain-on-failure',
  },

  // Browser projects
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
