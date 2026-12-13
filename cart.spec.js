const { test, expect } = require('@playwright/test');
const LoginPage = require('./pages/LoginPage');
const ProductsPage = require('./pages/ProductsPage');
const CartPage = require('./pages/CartPage');

test.describe('Cart Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

    const loginPage = new LoginPage(page);
    await loginPage.login('standard_user', 'secret_sauce');

    const productsPage = new ProductsPage(page);
    await productsPage.addProductToCart('Sauce Labs Backpack');
    await productsPage.openCart();
  });

  // 1. Cart should display added product
  test('Cart should display added product', async ({ page }) => {
    const cartPage = new CartPage(page);

    await expect.poll(() =>
      cartPage.isProductVisible('Sauce Labs Backpack')
    ).toBe(true);
  });

  // 2. Cart should contain one item
  test('Cart should contain one item', async ({ page }) => {
    const cartPage = new CartPage(page);

    expect(await cartPage.getCartItemsCount()).toBe(1);
  });

  // 3. Continue shopping
  test('Continue shopping should return to products page', async ({ page }) => {
    const cartPage = new CartPage(page);

    await cartPage.continueShopping();

    expect(await cartPage.isProductsPageVisible()).toBe(true);
  });

  // 4. Checkout button should open checkout page
  test('Checkout should open checkout page', async ({ page }) => {
    const cartPage = new CartPage(page);

    await cartPage.checkout();

    expect(await cartPage.isCheckoutPageVisible()).toBe(true);
  });

});