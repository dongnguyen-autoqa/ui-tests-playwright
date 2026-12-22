# Web UI and API tests with Playwright (TypeScript)

[![Playwright Tests](https://github.com/dongnguyen-autoqa/ui-tests-playwright/actions/workflows/playwright.yml/badge.svg)](https://github.com/dongnguyen-autoqa/ui-tests-playwright/actions/workflows/playwright.yml)

Test automation in **TypeScript with Playwright Test** for the public demo shop [saucedemo.com](https://www.saucedemo.com/),
plus API tests against the public fake REST API [JSONPlaceholder](https://jsonplaceholder.typicode.com/).

## What is tested

| Area | Tests |
|---|---|
| Login | A valid user reaches the products page; a locked-out user sees the error message and stays on the login page |
| Cart | Add a product, check the cart badge count, open the cart and check its contents |
| Cart with fixtures | The same flow written with custom fixtures: page objects and an already logged-in page are provided to the test |
| API | GET one resource, POST a new one, filter by a query parameter, 404 for an unknown id |

Every test runs on **Chromium, Firefox and WebKit**.

## Tech stack

| Area | Tool |
|---|---|
| Language | TypeScript |
| Test runner | Playwright Test (projects for three browsers, parallel workers) |
| UI tests | Page Object Model, `data-test` and role/placeholder locators, web-first assertions |
| API tests | Playwright `request` fixture |
| Fixtures | `test.extend` for page objects and a logged-in page |
| Test data | Kept in `data/testData.ts`, separate from locators (page objects) and from the base URL (config) |
| Reporting | HTML report, trace on retry |
| CI | GitHub Actions on every push and pull request; the HTML report is kept as an artifact |

## Project structure

```
pages/
  LoginPage.ts          username, password, login button, error message; goto(), login()
  InventoryPage.ts      title, cart badge, cart link; addToCart(productId), openCart()
  CartPage.ts           names of the items in the cart
fixtures/
  pages.ts              custom fixtures: loginPage, inventoryPage, cartPage, loggedInPage
data/
  testData.ts           users, products and expected messages used by the tests
tests/
  login.spec.ts         valid and locked-out login
  cart.spec.ts          add a product to the cart
  cart-fixture.spec.ts  the cart flow using the custom fixtures
  api-practice.spec.ts  GET, POST, filter and 404 API checks
playwright.config.ts    base URL, browsers, reporter, retries on CI
.github/workflows/      CI pipeline
```

## Run locally

```
npm ci
npx playwright install
npx playwright test                    # all tests, three browsers
npx playwright test --project=chromium # one browser
npx playwright test --headed           # watch the browser
npx playwright show-report             # open the HTML report
```
