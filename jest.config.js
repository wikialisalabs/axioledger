/** @type {import('jest').Config} */
module.exports = {
  // Root-level jest config for E2E tests only.
  // Unit tests live in each workspace package (packages/*/jest.config.js).
  roots: ['<rootDir>/tests/e2e'],
  testMatch: ['<rootDir>/tests/e2e/**/*.test.ts'],
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { tsconfig: { module: 'commonjs', esModuleInterop: true } }],
  },
  testEnvironment: 'node',
  testTimeout:     30000,
  moduleNameMapper: {
    '^@axioledger/evm-interop$':                   '<rootDir>/packages/evm-interop/src/index.ts',
    '^@axioledger/axio-design-system$':            '<rootDir>/design-system/src/index.ts',
    '^@axioledger/axq-sdk$':                       '<rootDir>/packages/axq-sdk/src/index.js',
  },
  globals: {
    // ts-jest handles TypeScript without a separate build step
  },
};
