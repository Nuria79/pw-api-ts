import 'dotenv/config';
import { defineConfig } from '@playwright/test';

const authHeaders: Record<string, string> = {};
if (process.env.API_TOKEN) {
  authHeaders['Authorization'] = `Bearer ${process.env.API_TOKEN}`;
}
if (process.env.API_KEY) {
  authHeaders['x-api-key'] = process.env.API_KEY;
}

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.BASE_URL ?? 'https://jsonplaceholder.typicode.com',
    extraHTTPHeaders: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...authHeaders,
    },
  },
  projects: [
    {
      name: 'api',
      testMatch: /.*\.api\.spec\.ts/,
    },
  ],
});
