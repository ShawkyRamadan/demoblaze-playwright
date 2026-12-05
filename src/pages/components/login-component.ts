import {expect, type Page ,type Locator} from '@playwright/test';
import { NavBar } from './nav-bar';
import { UserCredentials } from '../../api/models';
import { handleDialog } from '../../utils/dialog';

export class LoginComponent {
    // Locators
    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;
    private readonly errorMessage: Locator;

    // Variable
    private readonly page: Page;
    private readonly nav: NavBar;

    //Constructor
    constructor(page: Page, nav: NavBar) {
        this.page = page;
        this.nav = nav;
        this.usernameInput = page.getByRole('textbox', { name: 'Username' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.errorMessage = page.getByRole('button', { name: 'Close' });
    }

    //Action Methods

    async login(userCredentials: UserCredentials) {
        await this.usernameInput.fill(userCredentials.username);
        await this.passwordInput.fill(userCredentials.password);
        await this.loginButton.click();
    }


    // Assertion Methods

 

   async verifyLoginFailure(credentials: UserCredentials) {
    await this.usernameInput.fill(credentials.username);
    await this.passwordInput.fill(credentials.password);
    const dialogMessage = await handleDialog(this.page, async () => {
        await this.loginButton.click();
    });

    expect(dialogMessage).toBe('Wrong password.');
}

}