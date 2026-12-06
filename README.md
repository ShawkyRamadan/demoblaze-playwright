# Demoblaze Playwright Automation Framework

[![Playwright Tests](https://github.com/<your-username>/demoblaze-playwright/actions/workflows/playwright.yml/badge.svg)](https://github.com/<your-username>/demoblaze-playwright/actions/workflows/playwright.yml)
![Playwright](https://img.shields.io/badge/Playwright-1.65-2EAD33?logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Allure](https://img.shields.io/badge/Reporting-Allure-FF6F61)
![License](https://img.shields.io/badge/license-ISC-lightgrey)

A hybrid **UI + API + End-to-End** test automation framework for the [Demoblaze](https://www.demoblaze.com) e-commerce demo store, built with **Playwright** and **TypeScript**. It combines the Page Object Model with reusable UI components, a typed API client layer, custom fixtures, decorator-based reporting steps, structured logging, and rich **Allure** reports, all wired into a scheduled GitHub Actions pipeline.

---

## ✨ Key Features

- **Hybrid testing in one framework**: UI tests, API tests, and full end-to-end flows share the same fixtures, models, and utilities.
- **API-assisted E2E setup**: the end-to-end test registers and authenticates a user through the API, then injects the auth token as a browser cookie, skipping the slow UI login and keeping the test focused on the shopping journey.
- **Page Object Model with reusable components**: pages (`HomePage`, `ProductPage`, `CartPage`) compose shared components (`NavBar`, `LoginComponent`, `SignUpComponent`, `PlaceOrderComponent`, `ConfirmationComponent`) that mirror the real UI.
- **Typed API layer**: endpoint constants, typed request/response models (`UserCredentials`, `APIResult<T>`, `ApiError`), an `authApi` client, and a dedicated `ResponseVerifiers` class for consistent assertions.
- **Custom fixtures**: `apiContext`, `auth_Api`, page objects, and a `registeredUser` fixture that provisions a unique user via the API before a test runs.
- **Decorator-based steps**: custom `@step` and `@syncStep` decorators turn page-object and API methods into named Playwright steps that appear in Allure with business-readable titles.
- **Custom Allure reporter**: extends `allure-playwright` to enrich step titles with locators, URLs, and expected values for easier debugging.
- **Centralized logger**: timestamped, leveled logs (`TRACE` to `ERROR`) with automatic caller detection, written to the console and to a per-run file under `logs/`.
- **Environment-based configuration**: base and API URLs are loaded from `.env.*` files locally and from environment variables in CI, with fail-fast validation.
- **Tag-based execution**: run `@smoke`, `@api`, `@ui`, or `@e2e` subsets on demand.
- **CI/CD ready**: GitHub Actions runs on push, pull request, nightly schedule, and manual dispatch (with an optional grep filter), and publishes the Allure report as an artifact.
- **Failure diagnostics**: screenshots and video retained on failure, traces captured on first retry.

---

## 🗂 Project Structure

```
demoblaze-playwright/
├── .github/
│   └── workflows/
│       └── playwright.yml              # CI pipeline (push / PR / nightly / manual)
├── src/
│   ├── api/
│   │   ├── endpoints/
│   │   │   ├── auth-api.ts             # Sign-up / login client + token extraction
│   │   │   └── endpoints.ts            # Endpoint constants
│   │   ├── verifiers/
│   │   │   └── response-verifiers.ts   # Reusable API assertions
│   │   └── models.ts                   # Typed models + response helper
│   ├── config/
│   │   └── env.ts                      # Environment loading & validation
│   ├── fixtures/
│   │   └── test-fixtures.ts            # Custom fixtures (API context, pages, registeredUser)
│   ├── pages/
│   │   ├── home-page.ts
│   │   ├── product-page.ts
│   │   ├── cart-page.ts
│   │   └── components/                 # Reusable UI components
│   │       ├── nav-bar.ts
│   │       ├── login-component.ts
│   │       ├── sign-up-componen.ts
│   │       ├── place-order-component.ts
│   │       └── confirmation-component.ts
│   ├── reporter/
│   │   ├── allure-reporter.ts          # Custom detailed Allure reporter
│   │   └── clear-allure-results.ts     # Global setup: clean previous results
│   └── utils/
│       ├── dialog.ts                   # Browser dialog (alert) handling helper
│       ├── logger.ts                   # Centralized file + console logger
│       └── step.ts                     # @step / @syncStep decorators
├── test-data/
│   └── order.json                      # Checkout form data
├── tests/
│   ├── api/auth-api.spec.ts            # API tests
│   ├── ui/auth-ui.spec.ts              # UI tests
│   └── integration/e2e.spec.ts         # End-to-end tests
├── playwright.config.ts
├── tsconfig.json
└── package.json
```

---

## 🧰 Tech Stack

| Tool | Purpose |
|---|---|
| [Playwright](https://playwright.dev/) | UI and API automation, test runner |
| [TypeScript](https://www.typescriptlang.org/) | Static typing, decorators |
| [Allure Report](https://allurereport.org/) | Rich test reporting |
| [dotenv](https://github.com/motdotla/dotenv) | Environment configuration |
| GitHub Actions | Continuous Integration |

---

## ✅ Prerequisites

- [Node.js](https://nodejs.org/) **v20.12+** (v22 recommended, as used in CI)
- npm
- **Java 8+**, required by the Allure command-line tool to generate reports

---

## 🚀 Getting Started

**1. Clone the repository**
```bash
git clone https://github.com/<your-username>/demoblaze-playwright.git
cd demoblaze-playwright
```

**2. Install dependencies**
```bash
npm install
```

**3. Install Playwright browsers**
```bash
npx playwright install chromium
```

**4. Configure the environment**

Create a `.env.qa` file in the project root (environment files are git-ignored):

```env
BASE_URL=https://www.demoblaze.com
API_URL=https://api.demoblaze.com
```

> In CI, `BASE_URL` and `API_URL` are supplied as environment variables by the workflow instead.

---

## ▶️ Running the Tests

| Command | Description |
|---|---|
| `npm test` | Run the entire suite |
| `npm run test:ui` | Run UI tests (`@ui`) |
| `npm run test:api` | Run API tests (`@api`) |
| `npm run test:smoke` | Run smoke tests (`@smoke`) |
| `npx playwright test --grep @e2e` | Run end-to-end tests |
| `npx playwright test --ui` | Open Playwright UI mode |
| `npm run clean` | Remove previous Allure results and report |

---

## 📊 Reporting

Generate and open the Allure report after a run:

```bash
npm run report:allure:open
```

Or generate a standalone single-file report:

```bash
npm run report:allure
```

Previous results are cleared automatically before every run, so each report reflects only the latest execution. Execution logs are written to `logs/test-<timestamp>.log`.

---

## 🧪 Test Coverage

| ID | Type | Scenario | Tags |
|---|---|---|---|
| API-01 | API | Sign up a new user | `@smoke` `@api` |
| API-02 | API | Log in an existing user and extract the auth token | `@smoke` `@api` |
| API-03 | API | Log in with an invalid password returns an error | `@api` |
| API-04 | API | Sign up with an existing username returns an error | `@api` |
| UI-01 | UI | Sign up a new user through the UI | `@ui` |
| UI-02 | UI | Sign up, then log in and verify the welcome message | `@ui` |
| INT-01 | E2E | API sign-up and login, token cookie injection, add a product to the cart, verify total, place an order, and verify the confirmation | `@e2e` |

---

## 🏗 Design Notes

- **API for setup, UI for behavior**: the E2E test provisions its user and session through the API, so UI time is spent only on what the test is actually validating.
- **Isolated test data**: every test generates a unique user (`automation_user_<timestamp>`), so tests are independent and safe to run in parallel against a shared environment.
- **Clean separation of concerns**: locators and actions live in page objects and components, endpoint knowledge in the API client, and assertions for API responses in `ResponseVerifiers`.
- **Observable by design**: decorators, the custom Allure reporter, and the logger make every step traceable from the report down to the log file.
- **Parallel execution**: 3 workers locally and 4 on CI, with 2 retries on CI only.

---

## 🔄 Continuous Integration

The [GitHub Actions workflow](.github/workflows/playwright.yml) runs on every push and pull request to `main`, nightly at 00:00 UTC, and on demand. A manual run accepts an optional **grep** input (for example `@smoke`) to run a subset. Each run:

1. Installs dependencies and Chromium
2. Executes the Playwright suite
3. Generates the Allure report and uploads it as an artifact (7-day retention)
4. Uploads failure artifacts (screenshots, videos, traces) when a run fails

---

## 👤 Author

**Shawky Ramadan**
QA Engineer: Manual, API, Performance & Automation Testing

---

## 📄 License

This project is licensed under the ISC License.
