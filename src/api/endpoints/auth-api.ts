import { ENDPOINTS } from './endpoints';
import type { APIRequestContext } from '@playwright/test';
import { ApiError, toResult, UserCredentials } from '../models';
import { step, syncStep } from '../../utils/step';
import { Logger } from '../../utils/logger';


export class authApi {

    
    constructor(private readonly request: APIRequestContext) { }

    @syncStep('Encode User Password')
    private static encodePassword(password: string): string {
        return Buffer.from(password).toString('base64');
    }

    @syncStep('Prepare Authentication Payload')
    private static payloadCredentials(credentials: UserCredentials) {
        return {
            username: credentials.username,
            password: this.encodePassword(credentials.password)
        };
    }


    //Sign up 
    @step((credentials: UserCredentials) => `Register a New User "${credentials.username}"`)
    async signUp(credentials: UserCredentials) {
        Logger.info(`Starting user registration for "${credentials.username}"`);
        Logger.debug(`Sending POST request to "${ENDPOINTS.signup}"`);
        return toResult<string | ApiError>(
            await this.request.post(ENDPOINTS.signup, {
                data: authApi.payloadCredentials(credentials)
            })
        );
    }


    //Login 
    @step((credentials: UserCredentials) => `Authenticate User "${credentials.username}"`)
    async login(credentials: UserCredentials) {
        Logger.info(`Authenticating user "${credentials.username}"`);
        Logger.debug(`Sending POST request to "${ENDPOINTS.login}"`);
        return toResult<string | ApiError>(
            await this.request.post(ENDPOINTS.login, {
                data: authApi.payloadCredentials(credentials)
            })
        );
    }



    //Extract token 
    @syncStep('Extract Authentication Token')
    static extractToken(responseBody: string | ApiError): string {
        //for example > "Auth_token: dkjfhdafaskhj32"
        if (typeof responseBody !== 'string' || !responseBody.startsWith('Auth_token: ')) {
            Logger.error('Authentication token extraction failed: login response is not a valid auth token payload');
            throw new Error('Response body is not a valid auth token string');
        }
        Logger.debug('Authentication token extracted from login response');
        return responseBody.slice('Auth_token: '.length);

    }

}