import {expect, type Page ,type Locator} from '@playwright/test';
import { NavBar } from './components/nav-bar';
import { PlaceOrderComponent } from './components/place-order-component';

export class CartPage {

  //locators for cart page elements

  private readonly removeItemButton: Locator;
  private readonly emptyCartMessage: Locator;
  private readonly totalPrice: Locator;
  private readonly placeOrderButton: Locator;
  private readonly cartItemsRow: Locator;

  //variable for the page object
 readonly nav: NavBar;
  private readonly page: Page;

    //constructor
    constructor(page: Page) {    
      this.page = page;
      this.nav = new NavBar(page);

      this.removeItemButton = page.getByRole('button', { name: 'Remove' });
      this.emptyCartMessage = page.getByText('Your shopping cart is empty');
      this.totalPrice = page.getByRole('heading', { level: 3 });
      this.placeOrderButton = page.getByRole('button', { name: 'Place Order' });
      this.cartItemsRow = page.locator('#tbodyid').getByRole('row');
    }

    //Dynamic locators for cart items
    cartItemRowByProductName(productName: string): Locator {
      return this.cartItemsRow.filter({ has: this.page.getByRole('cell', { name: productName }) });
    }

    




    //action methods

    async placeOrder() {
      await this.placeOrderButton.click();
      return new PlaceOrderComponent(this.page);
    }

    async removeItem(productName: string) {
    await this.cartItemRowByProductName(productName).getByRole('link', { name: 'Delete' }).click();
    }

    //assertion methods

    async verifyItemInCart(productName: string, productPrice: number) {
        await expect(this.cartItemRowByProductName(productName)).toContainText(productName);
        await expect(this.cartItemRowByProductName(productName)).toContainText(productPrice.toString());
    }

    async verifyCartIsEmpty() {
      await expect(this.cartItemsRow).toHaveCount(0);
    }

    async verifyTotalPrice(expectedTotalPrice: number) {
      await expect(this.totalPrice).toHaveText(expectedTotalPrice.toString());
    }



}