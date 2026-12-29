import { test, expect } from '@playwright/test';

test.describe('REST API - /posts CRUD', () => {
  test('GET /posts/1 devuelve 200 y estructura esperada', async ({ request }) => {
    // URL final: https://jsonplaceholder.typicode.com/posts/1
    const response = await request.get('/posts/1');

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toMatchObject({
      id: 1,
      userId: expect.any(Number),
      title: expect.any(String),
      body: expect.any(String),
    });
  });

  test('POST /posts crea un recurso y devuelve 201', async ({ request }) => {
    // URL final: https://jsonplaceholder.typicode.com/posts
    const payload = {
      title: 'Playwright API CRUD',
      body: 'Probando POST desde Cypress a Playwright',
      userId: 1,
    };

    const response = await request.post('/posts', { data: payload });
    expect(response.status()).toBe(201);

    const created = await response.json();
    expect(created).toMatchObject(payload);
    expect(typeof created.id).toBe('number');
  });

  test('PUT /posts/1 reemplaza el recurso y devuelve 200', async ({ request }) => {
    // URL final: https://jsonplaceholder.typicode.com/posts/1
    const updatedPayload = {
      id: 1,
      title: 'Título actualizado con PUT',
      body: 'Contenido actualizado',
      userId: 1,
    };

    const response = await request.put('/posts/1', { data: updatedPayload });
    expect(response.status()).toBe(200);

    const updated = await response.json();
    expect(updated).toEqual(updatedPayload);
  });

  test('PATCH /posts/1 actualiza solo un campo', async ({ request }) => {
    // URL final: https://jsonplaceholder.typicode.com/posts/1
    const response = await request.patch('/posts/1', {
      data: { title: 'Solo cambia el título' },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.title).toBe('Solo cambia el título');
  });

  test('DELETE /posts/1 elimina el recurso y devuelve 200', async ({ request }) => {
    // URL final: https://jsonplaceholder.typicode.com/posts/1
    const response = await request.delete('/posts/1');
    expect(response.status()).toBe(200);
  });

  test('GET /posts/999999 devuelve 404 cuando no existe', async ({ request }) => {
    // URL final: https://jsonplaceholder.typicode.com/posts/999999
    const response = await request.get('/posts/999999');
    expect(response.status()).toBe(404);
  });
});
