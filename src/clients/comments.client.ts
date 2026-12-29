import { APIRequestContext, APIResponse } from '@playwright/test';

export class CommentsApiClient {  

  constructor(private readonly request: APIRequestContext) {}

  async getByPostId(postId: number): Promise<APIResponse> {
    return this.request.get(`/posts/${postId}/comments`);
  }
}

