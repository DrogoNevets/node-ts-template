// Custom error class for negative number errors
class NegativeNumberError extends Error {
  constructor(
    message: string = 'Factorial is not defined for negative numbers'
  ) {
    super(message);
    this.name = 'NegativeNumberError';

    // Maintains proper stack trace for where our error was thrown (only available on V8)
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, NegativeNumberError);
    }
  }
}

// Sample factorial function in TypeScript (recursive)
const factorial = (n: number): number => {
  if (n < 0) {
    throw new NegativeNumberError();
  }
  if (n === 0 || n === 1) {
    return 1;
  }
  return n * factorial(n - 1);
};

// Sample factorial function in TypeScript (iterative)
const loop = (n: number): number => {
  if (n < 0) {
    throw new NegativeNumberError();
  }

  let result = 1;
  while (n > 1) {
    result *= n;
    n--;
  }
  return result;
};

export { factorial, loop, NegativeNumberError };
