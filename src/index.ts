// Sample factorial function in TypeScript
const factorial = (n: number): number => {
  if (n < 0) {
    throw new Error('Factorial is not defined for negative numbers');
  }
  if (n === 0 || n === 1) {
    return 1;
  }
  return n * factorial(n - 1);
};

const loop = (n: number): number => {
  let result = 1;
  while (n > 1) {
    result *= n;
    n--;
  }
  return result;
};

export { factorial, loop };
