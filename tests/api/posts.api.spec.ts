import { test, expect } from '@playwright/test';

test.describe('REST API - /posts', () => {
  test('GET /posts/1 devuelve 200 y estructura esperada', async ({ request }) => {
    const response = await request.get('/posts/1');

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toMatchObject({
      id: 1,
      userId: expect.any(Number),
      title: expect.any(String),
      body: expect.any(String),
    });
  });
});
