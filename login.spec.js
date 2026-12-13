const { test, expect } = require('@playwright/test');

test.describe('Login Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  });

  // 1. Login with valid credentials
  test('Login successfully with valid credentials', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.getByText('Products')).toBeVisible();
  });

  // 2. Login with wrong password
  test('Login with wrong password', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('wrong_password');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(
      page.getByText('Epic sadface: Username and password do not match any user in this service')
    ).toBeVisible();
  });

  // 3. Login with empty password
  test('Login with empty password', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(
      page.getByText('Epic sadface: Password is required')
    ).toBeVisible();
  });

  // 4. Login with empty username
  test('Login with empty username', async ({ page }) => {
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(
      page.getByText('Epic sadface: Username is required')
    ).toBeVisible();
  });

  // 5. Login with both fields empty
  test('Login with empty username and password', async ({ page }) => {
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(
      page.getByText('Epic sadface: Username is required')
    ).toBeVisible();
  });

  // 6. Login with locked out user
  test('Login with locked out user', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('locked_out_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(
      page.getByText('Epic sadface: Sorry, this user has been locked out.')
    ).toBeVisible();
  });

});