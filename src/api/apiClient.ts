import { APIRequestContext, request } from '@playwright/test';
import { AuthApi } from './auth.api'

export async function createApiClient(): Promise<APIRequestContext> {
  return await request.newContext({
    extraHTTPHeaders: {
      'Content-Type': 'application/json',
    },
  });
}

export async function createAuthenticatedApiClient(): Promise<APIRequestContext> {
  const api = await request.newContext({
    extraHTTPHeaders: {
      'Content-Type': 'application/json',
    },
  });

  const authApi = new AuthApi(api);
  const token = await authApi.login();

  return await request.newContext({
    extraHTTPHeaders: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });
}
