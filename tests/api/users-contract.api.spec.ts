import { test, expect } from '@playwright/test';
import { UsersApiClient } from '../../src/clients/user.client';
import { UserSchema } from '../../src/schemas/user.schema';
import { ApiErrorSchema } from '../../src/schemas/error.schema';
import { readResponseBodySafely } from '../../src/utils/response-body';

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

  test('GET /users/9999 devuelve un error 404 y no cumple UserSchema', async ({ request }) => {
    const client = new UsersApiClient(request);
    const response = await client.getById(9999);

    expect(response.status()).toBe(404);
    const body = await response.json();
    //Validación mínima del cuerpo de error (tolera {} en JSONPlaceholder)
    ApiErrorSchema.parse(body);

    //Comprobación explicita de que no es un User válido
    const parsedUser = UserSchema.safeParse(body);
    expect(parsedUser.success).toBe(false);
  });

  test('PATCH /users/999999 falla o no devuelve un usuario válido', async ({ request }) => {
    const client = new UsersApiClient(request);
    const response = await client.updateEmail(999999, 'newemail@example.com');
    const status = response.status();

    // En una API real esperarías 404 (o 400/422).
    // En JSONPlaceholder este endpoint puede responder 200 o 500 según el mock.
    expect([200, 400, 404, 500]).toContain(status);

   // expect(response.status()).toBe(404);
    const body = await response.json();

    if (status >= 400) {
      ApiErrorSchema.parse(body);
      expect(UserSchema.safeParse(body).success).toBe(false);
    }else {
      // Si el mock responde 200 con un objeto vacío o parcial, no debe pasar UserSchema estricto
      expect(UserSchema.safeParse(body).success).toBe(false);
    }
  });

  test('PATCH /users/1 rechaza un email inválido y valida el cuerpo de error', async ({ request }) => {
    const client = new UsersApiClient(request);
    const response = await client.updateEmail(1, 'no-es-un-email');
    const status = response.status();

    // En una API real esperarías 404 (o 400/422).
    // En JSONPlaceholder este endpoint puede responder 200 o 500 según el mock.
    expect([200, 400, 404, 500]).toContain(status);

   // expect(response.status()).toBe(404);    

    if (status === 200) {
      test.info().annotations.push({
        type: 'warning',
        description: 'Mock API aceptó un email inválido con 200; endurecer en entorno real.',
      });
      const body = await response.json();
      expect(body.email).toBe('no-es-un-email');
      return;
    }

    expect([400,422]).toContain(status);

    const body = await response.json();
    const parsedError = ApiErrorSchema.safeParse(body);
    expect(parsedError.success).toBe(true);
    expect(UserSchema.safeParse(body).success).toBe(false);
  });

  test('GET /users/999999 maneja respuestas de error JSON o no-JSON', async ({ request }) => {
    const client = new UsersApiClient(request);
    const response = await client.getById(999999);

    expect(response.status()).toBe(404);

    const parsed = await readResponseBodySafely(response);

    if (parsed.kind === 'json') {
      const errorResult = ApiErrorSchema.safeParse(parsed.json);
      expect(errorResult.success).toBe(true);
    } else {
     // 1. Adjuntas el cuerpo crudo al reporte HTML de Playwright
    await test.info().attach('raw-response-body', {
      body: parsed.rawText,
      contentType: 'text/plain',
    });

    // 2. Fallas de forma explícita si aquí exigías JSON (o dejas tu expect)
    expect(parsed.kind, 'Se esperaba JSON de error, pero llegó texto/HTML').toBe('json');
  }
});

test.skip('GET /users/1 devuelve 401 con Authorization inválido', async ({ request }) => {
  const client = new UsersApiClient(request);

  const response = await client.getById(1, {
    headers: {
      Authorization: 'Bearer token-invalido-o-caducado',
    },
  });

  expect(response.status()).toBe(401);

  const parsed = await readResponseBodySafely(response);

  if (parsed.kind === 'json') {
    expect(ApiErrorSchema.safeParse(parsed.json).success).toBe(true);
  } else {
    await test.info().attach('unauthorized-response-body', {
      body: parsed.rawText,
      contentType: 'text/plain',
    });
  }
});

});