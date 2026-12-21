import { test, expect } from '../fixtures/pages';

// Cùng test giỏ hàng, nhưng dùng fixture: không cần new page object, không lặp lại bước login
test('add a product to the cart (with fixtures)', async ({ loggedInPage, cartPage, page }) => {
  await expect(loggedInPage.title).toHaveText('Products');

  await loggedInPage.addToCart('sauce-labs-backpack');
  await expect(loggedInPage.cartBadge).toHaveText('1');

  await loggedInPage.openCart();
  await expect(page).toHaveURL(/cart\.html/);
  await expect(cartPage.itemNames).toHaveText(['Sauce Labs Backpack']);
});
