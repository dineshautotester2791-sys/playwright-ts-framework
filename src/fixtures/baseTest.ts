import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';

type Pages = {
  homePage: HomePage;
  loginPage: LoginPage;
};

export const test = base.extend<Pages>({
  homePage: async ({ page }, use, testInfo) => {
    await use(new HomePage(page, testInfo));
  },
  loginPage: async ({ page }, use, testInfo) => {
    await use(new LoginPage(page, testInfo));
  },
});

// Automatically attach a final screenshot when a test passes (matching your TestListener)
test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status === 'passed') {
    const screenshot = await page.screenshot();
    await testInfo.attach('Test passed successfully', {
      body: screenshot,
      contentType: 'image/png',
    });
  }
});

export { expect } from '@playwright/test';