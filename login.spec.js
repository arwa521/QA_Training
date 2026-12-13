const { test, expect } = require('@playwright/test');
const LoginPage = require('./pages/LoginPage');
test.describe('Login Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  });

  // 1. Login with valid credentials
  test('Login successfully with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.getByText('Products')).toBeVisible();
  });

  // 2. Login with wrong password
  test('Login with wrong password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login('standard_user', 'wrong_password');

    await expect(
      page.getByText('Epic sadface: Username and password do not match any user in this service')
    ).toBeVisible();
  });

  // 3. Login with empty password
  test('Login with empty password', async ({ page }) => {
    const loginPage = new LoginPage(page);
await loginPage.login('standard_user', '');

    await expect(
      page.getByText('Epic sadface: Password is required')
    ).toBeVisible();
  });

  // 4. Login with empty username
  test('Login with empty username', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('', 'secret_sauce');
    await expect(
      page.getByText('Epic sadface: Username is required')
    ).toBeVisible();
  });

  // 5. Login with both fields empty
  test('Login with empty username and password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('', '');
    await expect(
      page.getByText('Epic sadface: Username is required')
    ).toBeVisible();
  });

  // 6. Login with locked out user
  test('Login with locked out user', async ({ page }) => {
    const loginPage = new LoginPage(page);

await loginPage.login('locked_out_user', 'secret_sauce');

    await expect(
      page.getByText('Epic sadface: Sorry, this user has been locked out.')
    ).toBeVisible();
  });

});