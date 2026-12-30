const { createUser } = require('./factories/userFactory');
const { test, expect } = require('@playwright/test');

test('User Factory should generate unique users', async () => {
  const user1 = createUser();
  const user2 = createUser();

  expect(user1.username).not.toBe(user2.username);
  expect(user1.password).toBe('Test123!');
  expect(user2.password).toBe('Test123!');
});