import { z } from 'zod';
import 'dotenv/config';

const environmentSchema = z.object({
  NODE_ENV: z.string().default('development'),
  SERVICE_NAME: z.string(),
  DB_HOST: z.string(),
  DB_PORT: z.coerce.number().default(5432),
  DB_USER: z.string(),
  DB_PASS: z.string(),
  DB_NAME: z.string(),
  DATABASE_URL: z.string(),
  SERVER_HOST: z.string(),
  PORT: z.coerce.number().default(5555),
  APP_SECRET: z.string(),
  SEEDS_ADMIN_NAME: z.string(),
  SEEDS_ADMIN_EMAIL: z.string().email(),
  SEEDS_ADMIN_PASSWORD: z.string(),
  APM_SERVICE_URL: z.string().optional(),
  APM_ELASTIC_TOKEN: z.string().optional(),
  APM_SERVICE_ENVIRONMENT: z.string().optional(),
  APM_SERVICE_VERIFY_SERVER: z.string().optional(),
  APM_SERVICE_SERVER_CA_CERT_FILE: z.string().optional(),
  APM_ACTIVE: z.string().optional(),
});

export const environment = (() => {
  try {
    return environmentSchema.parse(process.env);
  } catch (error) {
    throw new Error('Invalid environment variables' + error);
  }
})();
