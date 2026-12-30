import { test, expect } from '@playwright/test';
import { UsersApiClient } from '../../src/clients/user.client';
import { UserSchema } from '../../src/schemas/user.schema';

test.describe('REST API - /user/:id', () => {
  test('GET /users/1 devuelve un objecto válido', async ({ request }) => {
    // URL final: https://jsonplaceholder.typicode.com/users/1
    const client = new UsersApiClient(request);
    const response = await client.getById(1);

    expect(response.status()).toBe(200);
    const body = await response.json();

    // Valida que la respuesta sea un array y que cada elemento cumpla CommentSchema
    const user = UserSchema.parse(body);

    expect(user.id).toBe(1);
    expect(user.address.street.length).toBeGreaterThan(0);
    expect(user.address.city.length).toBeGreaterThan(0);
  });
});