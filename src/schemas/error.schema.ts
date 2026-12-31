import { z } from 'zod';

export const ApiErrorSchema = z.object({  
  message: z.string().min(1).optional(),
  error: z.string().min(1).optional(),
  details: z.string().optional(),
});

export type ApiError = z.infer<typeof ApiErrorSchema>;