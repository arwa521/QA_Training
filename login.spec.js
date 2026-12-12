const { test, expect } = require('@playwright/test');
test.describe('Login Tests', () => {
test.beforeAll(async () => {
  console.log('1 - beffore all');
});

test.afterAll(async () => {
  console.log('4 - after all');
});
test.beforeEach(async ({ page }) => {
  await page.goto('https://www.saucedemo.com/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });
});
test.afterEach(async ({ page }) => {
  console.log('Test finished');
});
test('Login with locked out user', async ({ page }) => {

  await page.getByPlaceholder('Username').fill('locked_out_user');

  await page.getByPlaceholder('Password').fill('secret_sauce');

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByText('Epic sadface: Sorry, this user has been locked out.')).toBeVisible();

});
test('Login successfully with valid credentials', async ({ page }) => {


  await page.getByPlaceholder('Username').fill('standard_user');

  await page.getByPlaceholder('Password').fill('secret_sauce');

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory.html/);

  await expect(page.getByText('Products')).toBeVisible();

});
});
test('External test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/', {
    waitUntil: 'domcontentloaded'
  });
  console.log('This test is outside Login Tests');


});

test.describe('Products Tests', () => {

  test.beforeEach(async ({ page }) => {

    await page.goto('https://www.saucedemo.com/', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

  });

  test('Products page should display products', async ({ page }) => {

    await expect(page.getByText('Products')).toBeVisible();

  });
  test('Products count should be 6', async ({ page }) => {

    await expect(page.locator('.inventory_item')).toHaveCount(6);
  
  });
});