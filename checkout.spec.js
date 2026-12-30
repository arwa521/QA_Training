const { createCheckoutData } = require('./factories/checkoutDataFactory');
const { test, expect } = require('./fixtures');
const CheckoutPage = require('./pages/CheckoutPage');
const CartPage = require('./pages/CartPage');

test.describe('Checkout Tests', () => {

  // 1. Checkout information page should open
  test('Checkout information page should open', async ({ cartPage }) => {
    const cart = new CartPage(cartPage);

    await cart.checkout();

    await expect(cartPage).toHaveURL(/checkout-step-one.html/);
  });

  // 2. Empty first name should show error
  test('Empty first name should show error', async ({ cartPage }) => {
    const cart = new CartPage(cartPage);
    const checkoutPage = new CheckoutPage(cartPage);

    await cart.checkout();

    await checkoutPage.fillCustomerInfo('', 'Ali', '12345');
    await checkoutPage.continue();

    await expect(checkoutPage.errorMessage)
      .toHaveText('Error: First Name is required');
  });

  // 3. Complete purchase successfully
  test('Complete purchase successfully', async ({ cartPage }) => {
    const cart = new CartPage(cartPage);
    const checkoutPage = new CheckoutPage(cartPage);

    await cart.checkout();

    const customer = createCheckoutData();

    await checkoutPage.fillCustomerInfo(
      customer.firstName,
      customer.lastName,
      customer.postalCode
    );

    await checkoutPage.continue();
    await checkoutPage.finish();
    await expect(cartPage).toHaveURL(/checkout-complete.html/);

    await expect(checkoutPage.completeHeader)
      .toHaveText('Thank you for your order!');
  });

  // 4. Cancel checkout
  test('Cancel checkout should return to cart', async ({ cartPage }) => {
    const cart = new CartPage(cartPage);

    await cart.checkout();

    const checkoutPage = new CheckoutPage(cartPage);

    await checkoutPage.cancel();

    await expect(cartPage).toHaveURL(/cart.html/);
  });

});