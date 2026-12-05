import {expect, type Page ,type Locator} from '@playwright/test';
import { NavBar } from './nav-bar';
import { placeOrderData} from '../../api/models';
import { handleDialog } from '../../utils/dialog';


export class ConfirmationComponent {

    // Locators
    private readonly confirmationMessage: Locator;
    private readonly okButton: Locator;
    private readonly orderDetails: Locator;

    //Variables
    private readonly page: Page;
    private readonly navBar: NavBar;

    // Constructor
    constructor(page: Page) {
        this.page = page;
        this.navBar = new NavBar(page);
        this.confirmationMessage = page.getByRole('heading', { name: 'Thank you for your purchase!' });
        this.okButton = page.getByRole('button', { name: 'OK' });
        this.orderDetails = page.locator('.sweet-alert > .lead ');
    }



    // Action Methods
    async clickOkButton() {
        await this.okButton.click();
    }



    // Assertion Methods


    async verifyOrderConfirmation(amount: number, order: placeOrderData) 
    {

        await expect(this.confirmationMessage).toBeVisible();
        await expect(this.orderDetails).toContainText(`Amount: ${amount} USD`);
        await expect(this.orderDetails).toContainText(`Card Number: ${order.creditCard}`);
        await expect(this.confirmationMessage).toBeVisible();
        await expect(this.orderDetails).toContainText(`Name: ${order.name}`);
        
    }


}