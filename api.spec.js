const { test, expect } = require('@playwright/test');

test.describe('API Tests', () => {

  test('GET request should return a post successfully', async ({ request }) => {

    const response = await request.get(
      'https://jsonplaceholder.typicode.com/posts/1'
    );

    // Verify status code
    expect(response.status()).toBe(200);

    // Get response body
    const data = await response.json();
// Verify response headers
expect(response.headers()['content-type']).toContain('application/json');

// Verify data types
expect(typeof data.id).toBe('number');
expect(typeof data.title).toBe('string');
expect(typeof data.body).toBe('string');
expect(typeof data.userId).toBe('number');

// Verify required fields
expect(data).toHaveProperty('id');
expect(data).toHaveProperty('title');
expect(data).toHaveProperty('body');
expect(data).toHaveProperty('userId');
    // Verify response data
    expect(data.id).toBe(1);
    expect(data.title).toBeTruthy();
    expect(data.userId).toBe(1);

  });
  test('POST request should create a new post', async ({ request }) => {

    const response = await request.post(
      'https://jsonplaceholder.typicode.com/posts',
      {
        data: {
          title: 'Automation QA',
          body: 'Learning API Testing with Playwright',
          userId: 1
        }
      }
    );
  
    expect(response.status()).toBe(201);
  
    const data = await response.json();
  
    expect(data.title).toBe('Automation QA');
    expect(data.body).toBe('Learning API Testing with Playwright');
    expect(data.userId).toBe(1);
    expect(data.id).toBeTruthy();
  
  });
  test('PUT request should update an existing post', async ({ request }) => {

    const response = await request.put(
      'https://jsonplaceholder.typicode.com/posts/1',
      {
        data: {
          id: 1,
          title: 'Updated QA Title',
          body: 'Updated content using Playwright',
          userId: 1
        }
      }
    );
  
    expect(response.status()).toBe(200);
  
    const data = await response.json();
  
    expect(data.id).toBe(1);
    expect(data.title).toBe('Updated QA Title');
    expect(data.body).toBe('Updated content using Playwright');
    expect(data.userId).toBe(1);
  
  });
  test('DELETE request should delete an existing post', async ({ request }) => {

    const response = await request.delete(
      'https://jsonplaceholder.typicode.com/posts/1'
    );
  
    expect(response.status()).toBe(200);
  
  });
  test('GET request should handle non-existing post', async ({ request }) => {

    const response = await request.get(
      'https://jsonplaceholder.typicode.com/posts/9999'
    );
  
    expect(response.status()).toBe(404);
  
  });
  test('POST login should return authentication token', async ({ request }) => {

    const response = await request.post(
      'https://reqres.in/api/login',
      {
        data: {
          email: 'eve.holt@reqres.in',
          password: 'cityslicka'
        }
      }
    );
  
    expect(response.status()).toBe(200);
  
    const data = await response.json();
  
    expect(data.token).toBeTruthy();
    expect(typeof data.token).toBe('string');
  
  });
  test('Login should fail when password is missing', async ({ request }) => {

    const response = await request.post(
      'https://reqres.in/api/login',
      {
        data: {
          email: 'eve.holt@reqres.in'
        }
      }
    );
   
    expect(response.status()).toBe(400);
  
    const data = await response.json();
  
    expect(data.error).toBeTruthy();
  
  });
 
});