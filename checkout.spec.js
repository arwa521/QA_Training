const { test, expect } = require('@playwright/test');

const LoginPage = require('./pages/LoginPage');
const ProductsPage = require('./pages/ProductsPage');
const CartPage = require('./pages/CartPage');
const CheckoutPage = require('./pages/CheckoutPage');

test.describe('Checkout Tests', () => {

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

    const cartPage = new CartPage(page);
    await cartPage.checkout();
  });

  // 1. Checkout information page should open
  test('Checkout information page should open', async ({ page }) => {
    await expect(page).toHaveURL(/checkout-step-one.html/);
  });

  // 2. Empty first name should show error
  test('Empty first name should show error', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.fillCustomerInfo('', 'Ali', '12345');
    await checkoutPage.continue();

    await expect(checkoutPage.errorMessage)
      .toHaveText('Error: First Name is required');
  });

  // 3. Complete purchase successfully
  test('Complete purchase successfully', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.fillCustomerInfo('Arwa', 'Ali', '12345');
    await checkoutPage.continue();
    await checkoutPage.finish();

    await expect(checkoutPage.completeHeader)
      .toHaveText('Thank you for your order!');
  });

  // 4. Cancel checkout
  test('Cancel checkout should return to cart', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.cancel();

    await expect(page).toHaveURL(/cart.html/);
  });

});