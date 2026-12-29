import { APIRequestContext, APIResponse } from '@playwright/test';
import { CreatePostPayload, Post } from '../schemas/post.schema';

export class PostsApiClient {
  private readonly basePath = '/posts';

  constructor(private readonly request: APIRequestContext) {}

  async getById(id: number): Promise<APIResponse> {
    return this.request.get(`${this.basePath}/${id}`);
  }

  async create(payload: CreatePostPayload): Promise<APIResponse> {
    return this.request.post(this.basePath, { data: payload });
  }

  async update(id: number, payload: Post): Promise<APIResponse> {
    return this.request.put(`${this.basePath}/${id}`, { data: payload });
  }

  async patch(id: number, payload: Partial<CreatePostPayload>): Promise<APIResponse> {
    return this.request.patch(`${this.basePath}/${id}`, { data: payload });
  }

  async remove(id: number): Promise<APIResponse> {
    return this.request.delete(`${this.basePath}/${id}`);
  }
}
