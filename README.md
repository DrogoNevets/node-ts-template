# Factorial Calculator

A TypeScript Node.js project that implements factorial calculation using both recursive and iterative approaches.

## Features

- **Recursive factorial function**: Classic recursive implementation
- **Iterative factorial function**: Loop-based implementation for better performance
- **TypeScript**: Full TypeScript support with strict type checking
- **100% Test Coverage**: Comprehensive Jest test suite with full coverage

## Installation

```bash
npm install
```

## Usage

### Development Mode
```bash
npm run dev
```

### Build and Run
```bash
npm run build
npm start
```

## Testing

### Run Tests
```bash
npm test
```

### Run Tests with Coverage
```bash
npm run test:coverage
```

### Run Tests in Watch Mode
```bash
npm run test:watch
```

### Run Tests for CI
```bash
npm run test:ci
```

## Functions

### `factorial(n: number): number`
Calculates factorial using recursion.
- Returns 1 for n = 0 or n = 1
- Throws error for negative numbers
- Uses recursive approach: n! = n × (n-1)!

### `loop(n: number): number`
Calculates factorial using iteration.
- Returns 1 for n ≤ 1
- Uses iterative approach with while loop
- More memory efficient than recursive version

## Project Structure

```
factorial/
├── src/
│   └── index.ts          # Main source file
├── tests/
│   ├── factorial.test.ts # Function tests
│   └── console.test.ts   # Output tests
├── dist/                 # Compiled JavaScript (generated)
├── coverage/             # Coverage reports (generated)
├── package.json          # Project configuration
├── tsconfig.json         # TypeScript configuration
├── jest.config.js        # Jest configuration
└── README.md            # This file
```

## Coverage Requirements

This project maintains 100% test coverage across:
- Statements: 100%
- Branches: 100%
- Functions: 100%
- Lines: 100%

The Jest configuration enforces these coverage thresholds and will fail builds if coverage drops below 100%.
