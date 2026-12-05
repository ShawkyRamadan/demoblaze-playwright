import {expect, type Page ,type Locator} from '@playwright/test';
import { NavBar } from './components/nav-bar';
import {handleDialog} from '../utils/dialog';
export class ProductPage {

  //locators for product page elements
  private readonly productTitle: Locator;
  private readonly productPrice: Locator;
  private readonly productDescription: Locator;
  private readonly addToCartButton: Locator;

  //variable for the page object
  private readonly nav: NavBar;
  private readonly page: Page;
  

  //constructor
  constructor(page: Page, nav: NavBar) {    
    this.page = page;
    this.nav = nav;
    this.productTitle = page.getByRole('heading', { level: 2 });
    this.productPrice = page.getByRole('heading', { level: 3 });
    this.productDescription = page.locator('#more-information>p');
    this.addToCartButton = page.getByRole('link', { name: 'Add to cart' });
  }


  //action methods


  async openProduct(productId: number) {
    await this.page.goto(`/prod.html?idp_= ${productId}`);
  }

  async clickAddToCartButton() {
   const dialogMessage = await handleDialog(this.page, async () => {
      await this.addToCartButton.click();
    });
    expect(dialogMessage).toBe('Product added');
  }

  //assertion methods

  async verifyProductDetails(expectedTitle: string, expectedPrice: number, expectedDescription: string) {
    await expect(this.productTitle).toHaveText(expectedTitle);
     await expect(this.productPrice).toHaveText(`$${expectedPrice} *includes tax`);
    await expect(this.productDescription).toHaveText(expectedDescription);
  }

}