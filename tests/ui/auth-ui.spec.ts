import { expect, test, generateUniqueUser } from '../../src/fixtures/test-fixtures';

test.describe('Auth UI', () => {

    test.beforeEach(async ({ homePage }) => {
        await homePage.goToHomePage();
    });

    test('UI-01 Sign up a new user @ui', async ({ homePage }) => {
        const user = generateUniqueUser();
        const signUpComponent = await homePage.nav.clickSignupLink();
        await signUpComponent.signUp(user);
    });

    test('UI-02 Sign in an existing user @ui', async ({ homePage }) => {
        const user = generateUniqueUser();
        const signUpComponent = await homePage.nav.clickSignupLink();
        await signUpComponent.signUp(user);
        const loginComponent = await homePage.nav.clickLoginLink();
        await loginComponent.login(user);
        await homePage.nav.verifyUserLoggedIn(user.username);

    });
});