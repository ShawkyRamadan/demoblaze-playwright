import {expect, type Page ,type Locator} from '@playwright/test';
import { NavBar } from './nav-bar';
import { placeOrderData} from '../../api/models';
import { handleDialog } from '../../utils/dialog';
import { ConfirmationComponent } from './confirmation-component';


export class PlaceOrderComponent {
    // Locators
 
    private readonly nameInput: Locator;
    private readonly countryInput: Locator;
    private readonly cityInput: Locator;
    private readonly creditCardInput: Locator;
    private readonly monthInput: Locator;
    private readonly yearInput: Locator;
    private readonly purchaseButton: Locator;
        private readonly root: Locator;


    //Variables
    private readonly placeOrderData: placeOrderData;
    private readonly page: Page;
    private readonly navBar: NavBar;

    // Constructor
    constructor(page: Page) {
        this.page = page;
        this.navBar = new NavBar(page);
        this.root = page.locator('#orderModal');
        this.nameInput = this.root.getByLabel('Name');
        this.countryInput = this.root.getByLabel('Country');
        this.cityInput = this.root.getByLabel('City');
        this.creditCardInput = this.root.getByLabel('Credit card');
        this.monthInput = this.root.getByLabel('Month');
        this.yearInput = this.root.getByLabel('Year');
        this.purchaseButton = this.root.getByRole('button', { name: 'Purchase' });
    }

    // Action Methods
    async fillPlaceOrderForm(data: placeOrderData):Promise<ConfirmationComponent> {
        await this.nameInput.fill(data.name);
        await this.countryInput.fill(data.country);
        await this.cityInput.fill(data.city);
        await this.creditCardInput.fill(data.creditCard);
        await this.monthInput.fill(data.month);
        await this.yearInput.fill(data.year);
        await this.purchaseButton.click();
        return new ConfirmationComponent(this.page);
    }


    // Assertion Methods


    // async verifyOrderConfirmation() {
    //     await expect(this.page.getByText('Thank you for your purchase!')).toBeVisible();
    // }

    async verifyOrderFailure() {

        const dialogMessage = await handleDialog(this.page,   () => 
             this.purchaseButton.click()
        );
        expect(dialogMessage).toContain('Please fill out Name and Creditcard.');
    }

}