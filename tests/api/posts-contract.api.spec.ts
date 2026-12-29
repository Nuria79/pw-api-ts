import { test, expect } from '@playwright/test';
import { PostsApiClient } from '../../src/clients/posts.client';
import { PostSchema } from '../../src/schemas/post.schema';

test.describe('REST API - /posts con cliente tipado y Zod', () => {
  test('GET /posts/1 cumple el contrato PostSchema', async ({ request }) => {
    const client = new PostsApiClient(request);
    const response = await client.getById(1);

    expect(response.status()).toBe(200);
    const body = await response.json();

    // Si algún campo falta, cambia de tipo o viene vacío, parse lanza un error claro
    const post = PostSchema.parse(body);
    expect(post.id).toBe(1);
  });

  test('POST /posts devuelve un recurso que cumple el contrato', async ({ request }) => {
    const client = new PostsApiClient(request);
    const payload = {
      title: 'Playwright con Zod',
      body: 'Validando contratos en runtime',
      userId: 1,
    };

    const response = await client.create(payload);
    expect(response.status()).toBe(201);

    const created = PostSchema.parse(await response.json());
    expect(created).toMatchObject(payload);
  });

  test('GET /posts/999999 devuelve 404', async ({ request }) => {
    const client = new PostsApiClient(request);
    const response = await client.getById(999999);
    expect(response.status()).toBe(404);
  });
});
