import 'dotenv/config';

export const env = {
  baseUrl: process.env.BASE_URL!,
  username: process.env.API_USERNAME!,
  password: process.env.API_PASSWORD!,
};