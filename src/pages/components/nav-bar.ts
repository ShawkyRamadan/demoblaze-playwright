import {expect, type Page ,type Locator} from '@playwright/test';
import { SignUpComponent } from './sign-up-componen';
import { LoginComponent } from './login-component';

export class NavBar {
    // Locators

    private readonly page: Page;
    private readonly loginLink: Locator;
    private readonly logoutLink: Locator;
    private readonly signupLink: Locator;
    private readonly cartLink: Locator;
    private readonly welcomeMessage: Locator;


    // Constructor
    constructor(page: Page) {
        this.page = page;
        this.loginLink = page.getByRole('link', { name: 'Log in' });
        this.logoutLink = page.getByRole('link', { name: 'Log out' });
        this.signupLink = page.getByRole('link', { name: 'Sign up' });
        this.cartLink = page.getByRole('link', { name: 'Cart' });
        this.welcomeMessage = page.getByRole('link', { name: /Welcome .*/ });
    }

    //Action Methods

    async clickLoginLink() {
        await this.loginLink.click();
        return new LoginComponent(this.page);
    }

    async clickLogoutLink() {
        await this.logoutLink.click();
    }

    async clickSignupLink() {
        await this.signupLink.click();
        return new SignUpComponent(this.page);
    }

    async clickCartLink() {
        await this.cartLink.first().click();
    }

    // Assertion Methods
    
    async verifyUserLoggedIn(username: string) {
        await expect(this.welcomeMessage).toHaveText(`Welcome ${username}`);
    }

    async verifyUserLoggedOut() {
        await expect(this.loginLink).toBeVisible();
     
    }
}