import { AllureReporter } from 'allure-playwright';
import type { TestCase, TestResult, TestStep } from '@playwright/test/reporter';

type StepParams = NonNullable<TestStep['params']>;

/**
 * Standalone Allure reporter for Playwright — copy this file into any project.
 *
 * Dependencies: `@playwright/test` and `allure-playwright` (v3).
 * Register it in `playwright.config.ts`:
 *
 *   reporter: [
 *     ['list'],
 *     ['./src/reporters/allure-reporter.ts', { resultsDir: 'allure-results', suiteTitle: true }],
 *   ]
 */

const REGEX_MATCHERS = ['toHaveURL', 'toHaveTitle'];

/** One-line rendering of any value Playwright recorded for a step. */
export function formatValue(value: unknown): string {
    if (value === undefined) return 'undefined';
    if (value === null) return 'null';
    if (typeof value === 'string') return JSON.stringify(value);
    if (typeof value === 'bigint') return `${value}n`;
    if (typeof value === 'number' || typeof value === 'boolean') return String(value);
    if (typeof value === 'function') return value.name ? `[function ${value.name}]` : '[function]';
    if (typeof value === 'symbol') return value.toString();
    if (value instanceof RegExp) return String(value);
    if (value instanceof Error) return `${value.name}: ${value.message}`;
    try {
        const json = JSON.stringify(value);
        return json ?? '[value could not be serialised]';
    } catch {
        return '[value could not be serialised]';
    }
}

function isEmptyObject(value: unknown): boolean {
    return typeof value === 'object' && value !== null && !Array.isArray(value) && Object.keys(value).length === 0;
}

/** Expected values that Playwright cannot pass to reporters, e.g. `toHaveURL(/pattern/)`. */
export function formatExpected(step: TestStep, expected: unknown): string {
    const matcher = REGEX_MATCHERS.some(name => step.title.includes(name));
    return matcher && isEmptyObject(expected) ? 'regular expression (not exposed by Playwright)' : formatValue(expected);
}

/** Appends every parameter that is not already visible in the title or handled separately. */
function appendParams(parts: string[], title: string, params: StepParams, handled: ReadonlySet<string>): void {
    for (const [key, value] of Object.entries(params)) {
        if (handled.has(key) || value === undefined) continue;
        const formatted = formatValue(value);
        // Playwright titles already embed some arguments, e.g. Fill "value", Press "Enter" or POST "POST".
        if (title.includes(formatted) || (typeof value === 'string' && title === value)) continue;
        parts.push(`${key}=${formatted}`);
    }
}

function describeAction(step: TestStep, params: StepParams): string {
    const parts = [step.title];
    const handled = new Set<string>();

    if (step.title === 'Navigate' && typeof params.url === 'string') {
        parts[0] = `Navigate to ${params.url}`;
        handled.add('url');
    }

    if (typeof params.locator === 'string') {
        parts.push(`on ${params.locator}`);
        handled.add('locator');
    }

    appendParams(parts, step.title, params, handled);
    return parts.join(' ');
}

function describeAssertion(step: TestStep, params: StepParams): string {
    const parts = [step.title];
    const handled = new Set<string>();

    if (typeof params.locator === 'string') {
        parts.push(`on ${params.locator}`);
        handled.add('locator');
    }

    if (Object.prototype.hasOwnProperty.call(params, 'expected')) {
        parts.push(`[expected: ${formatExpected(step, params.expected)}]`);
        handled.add('expected');
    }

    appendParams(parts, step.title, params, handled);
    return parts.join(' ');
}

function describeNamedStep(step: TestStep, params: StepParams): string {
    const parts = [step.title];
    appendParams(parts, step.title, params, new Set<string>());
    return parts.join(' ');
}

/**
 * Builds the title shown in Allure for a Playwright step. Steps without recorded params keep their
 * original title, so named `test.step` blocks (page-object methods) stay unchanged.
 */
export function describeStep(step: TestStep): string {
    const params: StepParams = step.params ?? {};
    if (Object.keys(params).length === 0) return step.title;

    if (step.category === 'pw:api') return describeAction(step, params);
    if (step.category === 'expect') return describeAssertion(step, params);
    if (step.category === 'test.step') return describeNamedStep(step, params);
    return step.title;
}

export default class DetailedAllureReporter extends AllureReporter {
    override onStepBegin(test: TestCase, result: TestResult, step: TestStep) {
        const title = step.title;
        const reportTitle = describeStep(step);

        if (reportTitle === title) {
            super.onStepBegin(test, result, step);
            return;
        }

        step.title = reportTitle;
        try {
            super.onStepBegin(test, result, step);
        } finally {
            step.title = title;
        }
    }
}