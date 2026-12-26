const path = require('path');

module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  rootDir: '.',
  testMatch: ['<rootDir>/src/**/__tests__/**/*.test.{ts,tsx}'],
  globals: {
    __DEV__: false,
  },
  moduleNameMapper: {
    '^@cqs/finance-logic$': path.resolve(__dirname, '../../packages/cqs-finance-logic/src/index.ts'),
  },
  transform: {
    '^.+\\.tsx?$': [
      'ts-jest',
      {
        tsconfig: {
          ...require('./tsconfig.json').compilerOptions,
          jsx: 'react-jsx',
          module: 'commonjs',
          moduleResolution: 'node',
        },
      },
    ],
  },
};
