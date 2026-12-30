const { test, expect } = require('./fixtures');
const ProductsPage = require('./pages/ProductsPage');

test.describe('Products Tests', () => {

  // 1. Products page should be visible
  test('Products page should display products', async ({ loggedInPage }) => {
    const productsPage = new ProductsPage(loggedInPage);

    await expect(productsPage.title).toBeVisible();
  });

  // 2. Products count should be 6
  test('Products count should be 6', async ({ loggedInPage }) => {
    const productsPage = new ProductsPage(loggedInPage);

    await expect(productsPage.getProductsCount()).toHaveCount(6);
  });

  // 3. Add product to cart
  test('Add product to cart', async ({ loggedInPage }) => {
    const productsPage = new ProductsPage(loggedInPage);

    await productsPage.addProductToCart('Sauce Labs Backpack');

    await expect(productsPage.cartBadge).toHaveText('1');
  });

  // 4. Remove product from cart
  test('Remove product from cart', async ({ loggedInPage }) => {
    const productsPage = new ProductsPage(loggedInPage);

    await productsPage.addProductToCart('Sauce Labs Backpack');

    await productsPage.removeProductFromCart('Sauce Labs Backpack');

    await expect(productsPage.cartBadge).toBeHidden();
  });

  // 5. Open shopping cart
  test('Open shopping cart', async ({ loggedInPage }) => {
    const productsPage = new ProductsPage(loggedInPage);

    await productsPage.addProductToCart('Sauce Labs Backpack');
    await productsPage.openCart();

    await expect(loggedInPage).toHaveURL(/cart.html/);
    await expect(loggedInPage.getByText('Sauce Labs Backpack')).toBeVisible();
  });

});