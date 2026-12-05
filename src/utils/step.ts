import { test } from '@playwright/test';
import { step as allureSyncStep } from 'allure-js-commons/sync';

/** A fixed step title, or a function that builds one from the method arguments. */
export type StepTitle<Args extends unknown[]> = string | ((...args: Args) => string);

type MethodStepDecorator = <This, Args extends unknown[], Result>(
    method: (this: This, ...args: Args) => Result,
    context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Result>,
) => (this: This, ...args: Args) => Result;

function resolveTitle<Args extends unknown[]>(title: StepTitle<Args>, args: Args): string {
    return typeof title === 'function' ? title(...args) : title;
}

/**
 * Adds a named Playwright step, also shown by the Allure reporter.
 * The title may be a function that builds a business-readable name from the method arguments,
 * which it receives in declaration order (include placeholders for arguments you do not use).
 * Arguments themselves are never reported.
 */
export function step(title: string): MethodStepDecorator;
export function step<Args extends unknown[]>(title: (...args: Args) => string): MethodStepDecorator;
export function step(title: StepTitle<unknown[]>): MethodStepDecorator {
    return function <This, Args extends unknown[], Result>(
        method: (this: This, ...args: Args) => Result,
        _context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Result>,
    ) {
        return function (this: This, ...args: Args): Result {
            const name = resolveTitle(title as unknown as StepTitle<Args>, args);
            // test.step types the callback result as T (not Awaited<T>) although promises are flattened at runtime.
            return test.step(name, () => method.call(this, ...args)) as Result;
        };
    };
}

/**
 * Adds an Allure step around a synchronous method without changing its signature or return type.
 * Use it for methods that must stay synchronous, e.g. ones returning a `Locator`.
 */
export function syncStep(title: string): MethodStepDecorator;
export function syncStep<Args extends unknown[]>(title: (...args: Args) => string): MethodStepDecorator;
export function syncStep(title: StepTitle<unknown[]>): MethodStepDecorator {
    return function <This, Args extends unknown[], Result>(
        method: (this: This, ...args: Args) => Result,
        _context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Result>,
    ) {
        return function (this: This, ...args: Args): Result {
            const name = resolveTitle(title as unknown as StepTitle<Args>, args);
            return allureSyncStep(name, () => method.call(this, ...args));
        };
    };
}