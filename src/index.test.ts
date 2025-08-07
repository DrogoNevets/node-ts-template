import { factorial, loop } from './index';

describe('factorial function', () => {
  describe('valid inputs', () => {
    test('should return 1 for factorial(0)', () => {
      expect(factorial(0)).toBe(1);
    });

    test('should return 1 for factorial(1)', () => {
      expect(factorial(1)).toBe(1);
    });

    test('should return 2 for factorial(2)', () => {
      expect(factorial(2)).toBe(2);
    });

    test('should return 6 for factorial(3)', () => {
      expect(factorial(3)).toBe(6);
    });

    test('should return 24 for factorial(4)', () => {
      expect(factorial(4)).toBe(24);
    });

    test('should return 120 for factorial(5)', () => {
      expect(factorial(5)).toBe(120);
    });

    test('should return 720 for factorial(6)', () => {
      expect(factorial(6)).toBe(720);
    });

    test('should return 5040 for factorial(7)', () => {
      expect(factorial(7)).toBe(5040);
    });

    test('should handle larger numbers correctly', () => {
      expect(factorial(10)).toBe(3628800);
    });
  });

  describe('invalid inputs', () => {
    test('should throw error for negative numbers', () => {
      expect(() => factorial(-1)).toThrow(
        'Factorial is not defined for negative numbers'
      );
    });

    test('should throw error for negative numbers (larger negative)', () => {
      expect(() => factorial(-5)).toThrow(
        'Factorial is not defined for negative numbers'
      );
    });

    test('should throw error for negative numbers (decimal)', () => {
      expect(() => factorial(-0.5)).toThrow(
        'Factorial is not defined for negative numbers'
      );
    });
  });
});

describe('loop function', () => {
  describe('valid inputs', () => {
    test('should return 1 for loop(0)', () => {
      expect(loop(0)).toBe(1);
    });

    test('should return 1 for loop(1)', () => {
      expect(loop(1)).toBe(1);
    });

    test('should return 2 for loop(2)', () => {
      expect(loop(2)).toBe(2);
    });

    test('should return 6 for loop(3)', () => {
      expect(loop(3)).toBe(6);
    });

    test('should return 24 for loop(4)', () => {
      expect(loop(4)).toBe(24);
    });

    test('should return 120 for loop(5)', () => {
      expect(loop(5)).toBe(120);
    });

    test('should return 720 for loop(6)', () => {
      expect(loop(6)).toBe(720);
    });

    test('should return 5040 for loop(7)', () => {
      expect(loop(7)).toBe(5040);
    });

    test('should handle larger numbers correctly', () => {
      expect(loop(10)).toBe(3628800);
    });
  });

  describe('edge cases', () => {
    test('should handle negative numbers (returns 1)', () => {
      expect(loop(-1)).toBe(1);
    });

    test('should handle larger negative numbers (returns 1)', () => {
      expect(loop(-5)).toBe(1);
    });
  });
});

describe('function comparison', () => {
  it.each([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10])(
    'factorial and loop should return same results for %i',
    (num: number) => {
      expect(factorial(num)).toBe(loop(num));
    }
  );
});
