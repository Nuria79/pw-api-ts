import { test, expect } from '@playwright/test';
import { z } from 'zod';
import { CommentsApiClient } from '../../src/clients/comments.client';
import { CommentSchema } from '../../src/schemas/comment.schema';

test.describe('REST API - /posts/:id/comments', () => {
  test('GET /posts/1/comments devuelve un array válido de comentarios', async ({ request }) => {
    // URL final: https://jsonplaceholder.typicode.com/posts/1/comments
    const client = new CommentsApiClient(request);
    const response = await client.getByPostId(1);

    expect(response.status()).toBe(200);
    const body = await response.json();

    // Valida que la respuesta sea un array y que cada elemento cumpla CommentSchema
    const comments = z.array(CommentSchema).parse(body);

    expect(comments.length).toBeGreaterThan(0);
    for (const comment of comments) {
      expect(comment.postId).toBe(1);
    }
  });
});