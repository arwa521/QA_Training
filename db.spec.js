const { test, expect } = require('@playwright/test');
const db = require('./db');

test.describe('Database Tests', () => {

  test('Users table should contain 6 users', async () => {
    const [rows] = await db.query(
      'SELECT * FROM users'
    );

    expect(rows).toHaveLength(6);
  });
  test('Users should have unique emails', async () => {
    const [rows] = await db.query(
      'SELECT email, COUNT(*) AS count FROM users GROUP BY email HAVING COUNT(*) > 1'
    );
  
    expect(rows).toHaveLength(0);
  });
  test('Users should not have empty username or email', async () => {
    const [rows] = await db.query(`
      SELECT * FROM users
      WHERE username IS NULL OR username = ''
      OR email IS NULL OR email = ''
    `);
  
    expect(rows).toHaveLength(0);
  });
  test('Users age should be between 18 and 60', async () => {
    const [rows] = await db.query(`
      SELECT * FROM users
      WHERE age < 18 OR age > 60
    `);
  
    expect(rows).toHaveLength(0);
  });
  test('Should update user age successfully', async () => {
    await db.query(
      'UPDATE users SET age = ? WHERE username = ?',
      [30, 'arwa_qa']
    );
  
    const [rows] = await db.query(
      'SELECT age FROM users WHERE username = ?',
      ['arwa_qa']
    );
  
    expect(rows[0].age).toBe(30);
  });
  test('Should delete user successfully', async () => {
    await db.query(
      'INSERT INTO users (username, email, age, status) VALUES (?, ?, ?, ?)',
      ['delete_test', 'delete_test@example.com', 25, 'active']
    );
  
    await db.query(
      'DELETE FROM users WHERE username = ?',
      ['delete_test']
    );
  
    const [rows] = await db.query(
      'SELECT * FROM users WHERE username = ?',
      ['delete_test']
    );
  
    expect(rows).toHaveLength(0);
  });
  test('Users should have valid status', async () => {
    const [rows] = await db.query(`
      SELECT * FROM users
      WHERE status NOT IN ('active', 'inactive')
    `);
  
    expect(rows).toHaveLength(0);
  });
  test('Orders table should contain 3 orders', async () => {
    const [rows] = await db.query(
      'SELECT * FROM orders'
    );
  
    expect(rows).toHaveLength(3);
  });
  test('Every order should belong to an existing user', async () => {
    const [rows] = await db.query(`
      SELECT orders.id
      FROM orders
      LEFT JOIN users ON orders.user_id = users.id
      WHERE users.id IS NULL
    `);
  
    expect(rows).toHaveLength(0);
  });
  test('Order amount should be greater than zero', async () => {
    const [rows] = await db.query(`
      SELECT * FROM orders
      WHERE amount <= 0
    `);
  
    expect(rows).toHaveLength(0);
  });
  test.afterAll(async () => {
    await db.end();
  });
});