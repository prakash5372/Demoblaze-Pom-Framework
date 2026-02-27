import { Page } from "@playwright/test";

export class UIHelpers {
  page: Page;
  constructor(page: Page) {
    this.page = page;
  } 
  async navigateToUrl(url: string) {
    await this.page.goto(url);
  }
  async timeout(){
    await this.page.waitForTimeout(2000);
  }
}