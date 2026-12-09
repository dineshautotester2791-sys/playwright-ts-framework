import { Locator, Page, TestInfo } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  private readonly signInNavLink: Locator;

  constructor(page: Page, testInfo: TestInfo) {
    super(page, testInfo);
    this.signInNavLink = page.locator("[data-test='nav-sign-in']");
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async clickSignIn(): Promise<void> {
    await this.click(this.signInNavLink, 'Sign In Navigation Link');
    await this.reportStep('Navigated to Sign In page');
  }
}