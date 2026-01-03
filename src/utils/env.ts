import 'dotenv/config';

export const env = {
    ci: {
      prefix: 'https://demoqa',
      suffix: '.com',
    },
    local: {
      api: 'https://demoqa.com',
      home: 'https://demoqa.com',
    },
    production: {
      api: process.env.BASE_URL!,
      home: process.env.BASE_URL!,
      username: process.env.API_USERNAME!,
      password: process.env.API_PASSWORD!
    },
    staging: {
      api: 'https://demoqa.com',
      home: 'https://demoqa.com',
    },
};