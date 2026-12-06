import { expect } from '@playwright/test';
import type { APIResult } from '../models';
import { step } from '../../utils/step';
import { Logger } from '../../utils/logger';


export class ResponseVerifiers {
    @step('Verify API Response Is Successful')
    static async verifySuccess(result: APIResult<any>) {
        Logger.info(`Verifying API response is successful (received status ${result.response.status()})`);
        await expect(result.response).toBeOK(); //2XX ok
    }

    @step('Verify API Response Body')
    static async verifyResponseBody(result: APIResult<any>, expectedBody: any) {
        Logger.debug(`Comparing API response body with the expected payload (status ${result.response.status()})`);
        expect(result.body).toEqual(expectedBody);
    }

    @step((_result: APIResult<any>, errorMessage: string) => `Verify API Error Response "${errorMessage}"`)
    static async verifyError(result: APIResult<any>, errorMessage: string) {
        Logger.info(`Verifying API error response reports "${errorMessage}"`);
        await ResponseVerifiers.verifyResponseBody(result, { errorMessage: errorMessage })
    }


} 