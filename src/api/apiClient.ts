import { APIRequestContext, request } from '@playwright/test';

export async function createApiClient(): Promise<APIRequestContext> {
  return await request.newContext({
    extraHTTPHeaders: {
      'Content-Type': 'application/json',
    },
  });
}