import {expect, type Page ,type Locator} from '@playwright/test';
import { NavBar } from './nav-bar';
import { UserCredentials } from '../../api/models';
import { handleDialog } from '../../utils/dialog';
export class SignUpComponent {
    // Locators
  
    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly signupButton: Locator;
    private readonly successMessage: Locator;
    //Variable
  private readonly page: Page;
  private readonly nav: NavBar;
    // Constructor
    constructor(page: Page) {
        this.page = page;
        this.nav = new NavBar(page);
        this.usernameInput = page.getByRole('textbox', { name: 'Username' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.signupButton = page.getByRole('button', { name: 'Sign up' });
        this.successMessage = page.getByRole('button', { name: 'Close' });
    }

    // Action Methods



    // async verifySignUpSuccess(credentials: UserCredentials) {
    //     await this.usernameInput.fill(credentials.username);
    //     await this.passwordInput.fill(credentials.password);
        
    // }


    // Assertion Methods

        async signUp(userCredentials: UserCredentials) {
        await this.usernameInput.fill(userCredentials.username);
        await this.passwordInput.fill(userCredentials.password);
        const dialogMessage = await handleDialog(this.page, async () => {
            await this.signupButton.click();
        });

        expect(dialogMessage).toBe('Sign up successful.');
    }

        async verifySignUpFailure(credentials: UserCredentials) {
        await this.usernameInput.fill(credentials.username);
        await this.passwordInput.fill(credentials.password);
        const dialogMessage = await handleDialog(this.page, async () => {
            await this.signupButton.click();
        });

        expect(dialogMessage).toBe('This user already exist.');
    }
}