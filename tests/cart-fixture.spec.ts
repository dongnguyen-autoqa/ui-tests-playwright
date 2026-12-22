import { test, expect } from '../fixtures/pages';
import { products } from '../data/testData';

// The same cart test written with custom fixtures: no page objects to create, no repeated login steps
test('add a product to the cart (with fixtures)', async ({ loggedInPage, cartPage, page }) => {
  await expect(loggedInPage.title).toHaveText('Products');

  await loggedInPage.addToCart(products.backpack.id);
  await expect(loggedInPage.cartBadge).toHaveText('1');

  await loggedInPage.openCart();
  await expect(page).toHaveURL(/cart\.html/);
  await expect(cartPage.itemNames).toHaveText([products.backpack.name]);
});
