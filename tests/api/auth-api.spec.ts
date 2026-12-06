import {test,expect,generateUniqueUser} from '../../src/fixtures/test-fixtures';
import {ResponseVerifiers} from '../../src/api/verifiers/response-verifiers';
import { authApi } from '../../src/api/endpoints/auth-api';


test.describe('Auth API', () => {
    test('API-01 Sign up a new user @smoke @api', async ({ auth_Api }) => {
        const user = generateUniqueUser();
        const response = await auth_Api.signUp(user);
        ResponseVerifiers.verifyResponseBody(response, '');
    });


    test('API-02 Sign in an existing user @smoke @api', async ({ auth_Api, registeredUser }) => {
        const response = await auth_Api.login(registeredUser);
        const token = await authApi.extractToken(response.body);
        await ResponseVerifiers.verifyResponseBody(response, `Auth_token: ${token}`);
    });

    test('API-03 Invalid login attempt @api', async ({ auth_Api, registeredUser }) => {
        const response = await auth_Api.login({ ...registeredUser, password: 'invalid' });
        await ResponseVerifiers.verifyError(response, 'Wrong password.');
    });

    test('API-04 Sign up with an existing user @api', async ({ auth_Api, registeredUser }) => {
        const response = await auth_Api.signUp(registeredUser);
        await ResponseVerifiers.verifyError(response, 'This user already exist.');
    });
});