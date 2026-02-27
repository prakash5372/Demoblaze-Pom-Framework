import { Locator, Page } from "@playwright/test";
import { BasePage } from "./basepage";
 
export interface PlaceOrderData {
    name: string;
    country: string;
    city: string;
    card: string;
    month: string;
    year: string;
}
export class HomePage extends BasePage {

    // Locators
    mobile: Locator;
    laptops: Locator;
    sonyLaptop: Locator;
    homeLink: Locator;
    addToCart: Locator;
    cartLink: Locator;
    placeorder: Locator;
    nameInput: Locator;
    countryInput: Locator
    cityInput: Locator;
    cardInput: Locator;
    monthInput: Locator;
    yearInput: Locator;
    purchaseButton: Locator;

    constructor(page: Page) {
        super(page);

        this.mobile = page.locator("//a[text()='Samsung galaxy s6']");
        this.addToCart = page.locator("//a[text()='Add to cart']");
        this.laptops = page.locator("//a[text()='Laptops']");
        this.sonyLaptop = page.locator("//a[text()='Sony vaio i5']");
        this.homeLink = page.locator("//a[contains(text(),'Home')]");
        this.addToCart = page.locator("//a[text()='Add to cart']");
        this.cartLink = page.locator("//a[text()='Cart']");
        this.placeorder = page.locator("//button[text()='Place Order']");
        this.nameInput = page.locator("#name");
        this.countryInput = page.locator("#country");
        this.cityInput = page.locator("#city");
        this.cardInput = page.locator("//input[@id='card']");
        this.monthInput = page.locator("#month");
        this.yearInput = page.locator("#year");
        this.purchaseButton = page.locator("//button[text()='Purchase']");

    }

    // Actions
    async clickMobile(data: 
        
    PlaceOrderData) {
        await this.clickElement(this.mobile);
        await this.addToCart.click();
        //  await this.handleAlert();
        await this.homeLink.click()
        await this.laptops.click();
        await this.sonyLaptop.click();
        // await this.homeLink.click()
        await this.addToCart.click();
        //  await this.handleAlert();
            await this.cartLink.click();
        await this.placeorder.click();
        await this.fill(this.nameInput, data.name);
        await this.fill(this.countryInput, data.country);
        await this.fill(this.cityInput, data.city);
        await this.fill(this.cardInput, data.card);
        await this.fill(this.monthInput, data.month);
        await this.fill(this.yearInput, data.year);
        await this.purchaseButton.click();

    }
}