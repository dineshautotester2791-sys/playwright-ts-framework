import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';
import * as path from 'path';

const envName = process.env.ENV || 'qa';
// Load local .env file if present; override: false ensures Jenkins env vars take priority
dotenv.config({ 
  path: path.resolve(__dirname, `config/${envName}.env`),
  override: false 
});

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI, // Fails build if test.only is accidentally left in code
  retries: process.env.CI ? 2 : 0, // Retry flaky tests in Jenkins
  workers: 2,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['junit', { outputFile: 'test-results/junit.xml' }], // Required for Jenkins test trend graphs
  ],
  use: {
    baseURL: process.env.BASE_URL || 'https://practicesoftwaretesting.com',
    // Forces headless in Jenkins (when CI=true) even if your .env file has HEADLESS=false
    headless: process.env.CI ? true : process.env.HEADLESS === 'true',
    actionTimeout: Number(process.env.TIMEOUT) || 10000,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});