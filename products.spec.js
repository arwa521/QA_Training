const { test, expect } = require('@playwright/test');
const LoginPage = require('./pages/LoginPage');
const ProductsPage = require('./pages/ProductsPage');

test.describe('Products Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

    const loginPage = new LoginPage(page);
    await loginPage.login('standard_user', 'secret_sauce');
  });

  // 1. Products page should be visible
  test('Products page should display products', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await expect(productsPage.title).toBeVisible();
  });

  // 2. Products count should be 6
  test('Products count should be 6', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    expect(await productsPage.getProductsCount()).toBe(6);
  });

  // 3. Add product to cart
  test('Add product to cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.addProductToCart('Sauce Labs Backpack');

    await expect(productsPage.cartBadge).toHaveText('1');
  });

  // 4. Remove product from cart
  test('Remove product from cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.addProductToCart('Sauce Labs Backpack');

    await productsPage.removeProductFromCart('Sauce Labs Backpack');

    await expect(productsPage.cartBadge).toBeHidden();
  });

  // 5. Open shopping cart
  test('Open shopping cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.addProductToCart('Sauce Labs Backpack');
    await productsPage.openCart();

    await expect(page).toHaveURL(/cart.html/);
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
  });

});