import {expect, type Page ,type Locator} from '@playwright/test';
import { NavBar } from './components/nav-bar';
export class HomePage {


//locators for home page elements
private readonly productCard: Locator;
private readonly productTitle: Locator;
private readonly productPrice: Locator;

//variable for the page object
 readonly nav: NavBar;
private readonly page: Page;



//constructor

constructor(page: Page) {
  this.page = page;
  this.nav = new NavBar(page);
  this.productCard = page.locator('.card-block');
  this.productTitle = page.getByRole('heading', { level: 4 });
  this.productPrice = page.getByRole('heading', { level: 5 });
}

//action methods
async goToHomePage() {
  await this.page.goto('/index.html');
}

productCardLocator(productName: string): Locator {
  return this.productCard.filter({ has: this.page.getByRole('link', { name: productName }) });

}

// clicck on product card by product name
async clickOnProductCard(productName: string) {
  await this.productCardLocator(productName).getByRole('link', { name: productName }).click();
}

//assertion methods

//verify product card is visible by product name
async verifyProductCardVisible(productName: string) {
  await expect(this.productCardLocator(productName)).toBeVisible();
}


}