import 'reflect-metadata';

process.env.TZ = 'UTC';

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-secret-key';
process.env.SERVER_HOST = 'http://localhost:3000';
process.env.DATABASE_URL = 'postgresql://test:test@localhost:5432/test_db';
process.env.SERVICE_NAME = 'teddy-shortener-api-test';
process.env.DB_HOST = 'localhost';
process.env.DB_USER = 'test';
process.env.DB_PASS = 'test';
process.env.DB_NAME = 'test_db';
process.env.SERVER_PORT = '3000';
process.env.APP_SECRET = 'test-app-secret';
process.env.SEEDS_ADMIN_NAME = 'Admin Test';
process.env.SEEDS_ADMIN_EMAIL = 'admin@test.com';
process.env.SEEDS_ADMIN_PASSWORD = 'Admin123!';

global.console = {
  ...console,
  log: jest.fn(),
  debug: jest.fn(),
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
};
