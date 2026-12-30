import { APIRequestContext, APIResponse } from '@playwright/test';

export class UsersApiClient {
    constructor(private readonly request: APIRequestContext) {}

    async getById(userId: number): Promise<APIResponse>{
        return this.request.get(`/users/${userId}`);        
    }

    async updateEmail(userId: number, email: string): Promise<APIResponse>{
        return this.request.patch(`/users/${userId}`, {data: {email}})        
    }
}