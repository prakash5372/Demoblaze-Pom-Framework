import {expect,Locator,Page} from '@playwright/test';

export class BasePage {
  page: Page;
  constructor(page: Page) {
    this.page = page;
  }
  async clickElement(element: Locator) {
    await expect(element).toBeVisible();
    await element.click();
  }
  async fill(locator: Locator, inputValue: string) {
    await expect(locator).toBeVisible();
    await locator.fill(inputValue);
  }
  async handleAlert() {
        this.page.once('dialog', async dialog => {
            console.log(`Alert Message: ${dialog.message()}`);
            await dialog.accept();
        });
      }
    }