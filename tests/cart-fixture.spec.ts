import { test, expect } from '../fixtures/pages';

// The same cart test written with custom fixtures: no page objects to create, no repeated login steps
test('add a product to the cart (with fixtures)', async ({ loggedInPage, cartPage, page }) => {
  await expect(loggedInPage.title).toHaveText('Products');

  await loggedInPage.addToCart('sauce-labs-backpack');
  await expect(loggedInPage.cartBadge).toHaveText('1');

  await loggedInPage.openCart();
  await expect(page).toHaveURL(/cart\.html/);
  await expect(cartPage.itemNames).toHaveText(['Sauce Labs Backpack']);
});
