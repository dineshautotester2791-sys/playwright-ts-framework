import { Locator, Page, TestInfo } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  private readonly emailInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessage: Locator;
  private readonly accountHeading: Locator;

  constructor(page: Page, testInfo: TestInfo) {
    super(page, testInfo);
    this.emailInput = page.locator("[data-test='email']");
    this.passwordInput = page.locator("[data-test='password']");
    this.loginButton = page.locator("[data-test='login-submit']");
    this.errorMessage = page.locator("[data-test='login-error']");
    this.accountHeading = page.locator("[data-test='page-title']");
  }

  async login(email: string, password: string): Promise<void> {
    await this.fill(this.emailInput, email, 'Email Field');
    await this.fill(this.passwordInput, password, 'Password Field');
    await this.reportStepWithScreenshot('Entered credentials and submitting login form');
    await this.click(this.loginButton, 'Login Submit Button');
  }

  async getErrorMessage(): Promise<string> {
    return this.getText(this.errorMessage, 'Login Error Message');
  }

  async getAccountHeading(): Promise<string> {
    return this.getText(this.accountHeading, 'Account Page Heading');
  }
}