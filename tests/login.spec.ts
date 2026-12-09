import { test, expect } from '../src/fixtures/baseTest';
import { getExcelData, LoginTestData } from '../src/utils/excelUtils';

const loginRows = getExcelData<LoginTestData>('LoginData');

test.describe('Toolshop Login Suite', () => {
  for (const data of loginRows) {
    test(`Verify login for ${data.email} (${data.expectedResult})`, async ({
      homePage,
      loginPage,
    }) => {
      await homePage.open();
      await homePage.clickSignIn();
      await loginPage.login(data.email, data.password);

      if (data.expectedResult.toLowerCase() === 'valid') {
        await expect(await loginPage.getAccountHeading()).toBe('My account');
      } else {
        await expect(await loginPage.getErrorMessage()).toContain('Invalid email or password');
      }
    });
  }
});