import { z } from 'zod';

export const PostSchema = z.object({
  userId: z.number().int().positive(),
  id: z.number().int().positive(),
  title: z.string().min(1),
  body: z.string().min(1),
});

export type Post = z.infer<typeof PostSchema>;

export const CreatePostPayloadSchema = PostSchema.omit({ id: true });
export type CreatePostPayload = z.infer<typeof CreatePostPayloadSchema>;
