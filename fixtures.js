const { test: base, expect } = require('@playwright/test');
const LoginPage = require('./pages/LoginPage');
const ProductsPage = require('./pages/ProductsPage');
const users = require('./test-data/users');

const test = base.extend({

  // Login Fixture
  loggedInPage: async ({ page }, use) => {

    const loginPage = new LoginPage(page);

    await page.goto('/', {
      waitUntil: 'domcontentloaded'
    });

    await loginPage.login(
      users.standard.username,
      users.standard.password
    );

    await page.locator('.inventory_item').first().waitFor({
      state: 'visible',
      timeout: 10000
    });

    await use(page);
  },

  // Cart Fixture
  cartPage: async ({ loggedInPage }, use) => {

    const productsPage = new ProductsPage(loggedInPage);

    await productsPage.addProductToCart('Sauce Labs Backpack');

    await productsPage.openCart();

    await use(loggedInPage);
  }

});

module.exports = { test, expect };