const { createUser } = require('./factories/userFactory');
const users = require('./test-data/users');
const { test, expect } = require('@playwright/test');
const LoginPage = require('./pages/LoginPage');

test.describe('Login Tests', () => {

  test.beforeEach(async ({ page }) => {
  
    await page.goto('https://www.saucedemo.com/', {
      waitUntil: 'domcontentloaded',
      timeout: 20000
    });
  
   
  });

  // 1. Valid credentials
  test('Login successfully with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(
      users.standard.username,
      users.standard.password
    );

    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.getByText('Products')).toBeVisible();
  });

// Data-Driven Login Tests
users.invalidCases.forEach((user) => {

  test(`Login - ${user.name}`, async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.login(user.username, user.password);

    await expect(
      page.getByText(user.expectedMessage)
    ).toBeVisible();

  });

});

  // 3. Empty password
  test('Login with empty password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(users.standard.username, '');

    await expect(
      page.getByText('Epic sadface: Password is required')
    ).toBeVisible();
  });

  // 4. Empty username
  test('Login with empty username', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login('', users.standard.password);

    await expect(
      page.getByText('Epic sadface: Username is required')
    ).toBeVisible();
  });

  // 5. Both fields empty
  test('Login with empty username and password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login('', '');

    await expect(
      page.getByText('Epic sadface: Username is required')
    ).toBeVisible();
  });



});
test('User Factory should generate unique users', async () => {

  const user1 = createUser();
  const user2 = createUser();

  console.log('User 1:', user1);
  console.log('User 2:', user2);

  expect(user1.username).not.toBe(user2.username);

});