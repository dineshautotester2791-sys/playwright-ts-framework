import { Locator, Page, TestInfo, test } from '@playwright/test';
import { logger } from '../utils/logger';

export class BasePage {
  constructor(
    protected readonly page: Page,
    protected readonly testInfo: TestInfo
  ) {}

  protected async click(locator: Locator, elementName: string): Promise<void> {
    await locator.click();
    logger.info(`Clicked on: ${elementName}`);
  }

  protected async fill(locator: Locator, value: string, elementName: string): Promise<void> {
    await locator.fill(value);
    logger.info(`Entered text '${value}' into: ${elementName}`);
  }

  protected async getText(locator: Locator, elementName: string): Promise<string> {
    const text = (await locator.textContent())?.trim() ?? '';
    logger.info(`Fetched text '${text}' from: ${elementName}`);
    return text;
  }

  // High-level text step in Playwright HTML Report
  protected async reportStep(stepTitle: string): Promise<void> {
    await test.step(stepTitle, async () => {});
  }

  // High-level step WITH embedded screenshot in Playwright HTML Report
  protected async reportStepWithScreenshot(stepTitle: string): Promise<void> {
    await test.step(stepTitle, async () => {
      const screenshot = await this.page.screenshot();
      await this.testInfo.attach(stepTitle, {
        body: screenshot,
        contentType: 'image/png',
      });
    });
  }
}