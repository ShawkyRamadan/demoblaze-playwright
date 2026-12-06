import { test as base, expect, type APIRequestContext } from '@playwright/test';
import { authApi } from '../api/endpoints/auth-api';
import { HomePage } from '../pages/home-page';
import { ProductPage } from '../pages/product-page';
import { CartPage } from '../pages/cart-page';
import { env } from '../config/env'
import { type UserCredentials } from '../api/models';

export function generateUniqueUser(): UserCredentials {
    return {
        username: `automation_user_${Date.now()}`,
        password: `Test@111`
    }
}

interface Fixtures {
    apiContext: APIRequestContext;
    auth_Api: authApi;
    homePage: HomePage;
    productPage: ProductPage;
    cartPage: CartPage;
    registeredUser: UserCredentials;
}


export const test = base.extend<Fixtures>({
    apiContext: async ({ playwright }, use) => {
        //pre condition: setup API context
        const context = await playwright.request.newContext({ baseURL: env.apiUrl });
        await use(context); //test case exec
        //post condition: cleanup API context if needed
        await context.dispose(); //cleanup API context
    },

    auth_Api: async ({ apiContext }, use) => {
        await use(new authApi(apiContext));
    },

    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },
    productPage: async ({ page }, use) => {
        await use(new ProductPage(page));
    },
    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    },
    registeredUser: async ({ auth_Api }, use) => {
        const user = generateUniqueUser();
        await auth_Api.signUp(user);
        await use(user);
    }

});


export { expect };