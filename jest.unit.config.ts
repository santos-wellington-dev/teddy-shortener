import type { Config } from 'jest';

const config: Config = {
  testEnvironment: 'node',
  coverageDirectory: 'coverage/unit',
  collectCoverageFrom: ['<rootDir>/src/**/*.ts', '!**/__tests__/**'],
  setupFiles: ['<rootDir>/src/__tests__/config/setup.ts'],
  setupFilesAfterEnv: ['<rootDir>/src/__tests__/config/setup-after-env.ts'],
  testMatch: ['**/__tests__/unit/**/*.test.ts'],
  moduleNameMapper: {
    '@/(.+)': '<rootDir>/src/$1',
  },
  testTimeout: 20000,
  globals: {
    'ts-jest': {
      tsconfig: 'tsconfig.json',
    },
  },
};

export default config;
