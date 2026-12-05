import type { APIResponse } from '@playwright/test';
import { test } from '@playwright/test';
import { Logger } from '../utils/logger';


export interface UserCredentials 
{
    username: string;
    password: string;
}

export interface placeOrderData
 {
    name: string;
    country: string;
    city: string;
    creditCard: string;
    month: string;
    year: string;
}

export interface APIResult<T>
 {
    response: APIResponse,
    body: T
}


export interface ApiError 
{
    errorMessage: string;
}




export async function toResult<T>(response: APIResponse): Promise<APIResult<T>> {
    return test.step('Read API Response Body', async () => {
        const isJson = response.headers()['content-type']?.includes('application/json');
        const body = isJson ? await response.json() : await response.text();
        Logger.debug(`Received ${isJson ? 'JSON' : 'text'} response with status ${response.status()} from ${response.url()}`);
        return {
            response,
            body
        };
    });
}