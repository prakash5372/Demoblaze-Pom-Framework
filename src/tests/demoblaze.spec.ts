import {test, expect} from '@playwright/test';
import { HomePage } from '../pages/homepage';
import { UIHelpers } from '../utilites/uihelpers';
import { BasePage } from '../pages/basepage';
import path from 'path';
import dotenv from 'dotenv';
import fs from 'fs';



test.describe('Demoblaze', () => {
    let homePage: HomePage;
    let uiHelpers: UIHelpers;
    let basePage: BasePage;
    let mobile:HomePage;
    let demo:any
test.beforeAll(async () => {

    let testingfile=fs.readFileSync("./src/testdata/demo.json", 'utf-8');
    demo = await JSON.parse(testingfile); 

})

test.beforeEach(async ({ page }) => {
  let  homePage = new HomePage(page);
   let uiHelpers = new UIHelpers(page);
   let basePage = new BasePage(page);
    await uiHelpers.navigateToUrl(process.env.URL!);
    await uiHelpers.timeout();
})
test('Verify that user can add a product to cart', async ({ page }) => {
   
    let  homePage = new HomePage(page);
   let uiHelpers = new UIHelpers(page);
    let basePage = new BasePage(page);

    await uiHelpers.navigateToUrl(process.env.URL!);
    await homePage.clickMobile(demo.placeOrder);
    await page.waitForTimeout(2000);

})
test('Verify that user can add a product to cart 1', async ({ page }) => {
   
    let  homePage = new HomePage(page);
   let uiHelpers = new UIHelpers(page);
    let basePage = new BasePage(page);

    await uiHelpers.navigateToUrl(process.env.URL!);
    await homePage.clickMobile(demo.placeOrder);
    await page.waitForTimeout(2000);

})

})
