const { test, expect } = require('./fixtures');
const CartPage = require('./pages/CartPage');

test.describe('Cart Tests', () => {

  // 1. Cart should display added product
  test('Cart should display added product', async ({ cartPage }) => {
    const cart = new CartPage(cartPage);

    await expect.poll(() =>
      cart.isProductVisible('Sauce Labs Backpack')
    ).toBe(true);
  });

  // 2. Cart should contain one item
  test('Cart should contain one item', async ({ cartPage }) => {
    const cart = new CartPage(cartPage);

    expect(await cart.getCartItemsCount()).toBe(1);
  });

  // 3. Continue shopping
  test('Continue shopping should return to products page', async ({ cartPage }) => {
    const cart = new CartPage(cartPage);

    await cart.continueShopping();

    expect(await cart.isProductsPageVisible()).toBe(true);
  });

  // 4. Checkout button should open checkout page
  test('Checkout should open checkout page', async ({ cartPage }) => {
    const cart = new CartPage(cartPage);

    await cart.checkout();

    expect(await cart.isCheckoutPageVisible()).toBe(true);
  });

});