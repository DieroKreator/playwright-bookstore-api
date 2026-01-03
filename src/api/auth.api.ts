import { APIRequestContext } from '@playwright/test';
import { env } from '../utils/env'

export class AuthApi {
    constructor(private api: APIRequestContext) {}

    async login(): Promise<string> {
    const response = await this.api.post('/Account/v1/Authorized', {
      data: {
        username: env.production.username,
        password: env.production.password,
      },
    });

    if (!response.ok()) {
      throw new Error(`Login failed: ${response.status()}`);
    }

    const body = await response.json();
    return body.accessToken;
    }
}