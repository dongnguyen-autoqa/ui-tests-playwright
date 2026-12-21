import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

// Khai báo các fixture tự định nghĩa và kiểu của chúng
type MyFixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  loggedInPage: InventoryPage;   // đã đăng nhập sẵn
};

export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));          // tạo page object, đưa cho test dùng
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  loggedInPage: async ({ loginPage, inventoryPage }, use) => {
    await loginPage.goto();                  // SETUP: chạy TRƯỚC test
    await loginPage.login('standard_user', 'secret_sauce');
    await use(inventoryPage);                // test chạy ở đây
    // TEARDOWN: code viết sau use() chạy SAU test (vd dọn dữ liệu)
  },
});

export { expect } from '@playwright/test';
