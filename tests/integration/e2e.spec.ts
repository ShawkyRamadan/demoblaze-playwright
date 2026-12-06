import { authApi } from '../../src/api/endpoints/auth-api';
import { env } from '../../src/config/env';
import { expect, test, generateUniqueUser } from '../../src/fixtures/test-fixtures';
import orderData from '../../test-data/order.json';

test.describe('End-to-End Tests', () => {

    test('INT-01 should perform end-to-end scenario @e2e', async ({ auth_Api, context, homePage, productPage, cartPage }) => {
        // Your test steps go here
        const user = generateUniqueUser();
        await auth_Api.signUp(user);
        const loginResponse = await auth_Api.login(user);
        const token = await authApi.extractToken(loginResponse.body);
        await context.addCookies([{ name: 'tokenp_', value: token, url: env.baseUrl }]);


        // Continue with your test steps after setting the cookie
        await homePage.goToHomePage();
        await homePage.nav.verifyUserLoggedIn(user.username);

        await homePage.verifyProductCardVisible('Samsung galaxy s6');
        await homePage.clickOnProductCard('Samsung galaxy s6');
        await productPage.clickAddToCartButton();
        await cartPage.nav.clickCartLink();
        await cartPage.verifyTotalPrice(360);
        const placeOrderDialog = await cartPage.placeOrder();

        const confirmComponent = await placeOrderDialog.fillPlaceOrderForm(orderData);
        await confirmComponent.verifyOrderConfirmation(360, orderData);
    });

});