import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { users } from '../data/testData';

// Custom fixtures and their types
type MyFixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  loggedInPage: InventoryPage;   // already logged in
};

export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));          // create the page object and hand it to the test
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  loggedInPage: async ({ loginPage, inventoryPage }, use) => {
    await loginPage.goto();                  // setup: runs before the test
    await loginPage.login(users.standard.username, users.standard.password);
    await use(inventoryPage);                // the test runs here
    // teardown: code after use() runs after the test (e.g. clean up data)
  },
});

export { expect } from '@playwright/test';
