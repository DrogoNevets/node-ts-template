import { factorial, loop, NegativeNumberError } from './index';

describe('NegativeNumberError', () => {
  describe('constructor', () => {
    it('should create error with default message', () => {
      const error = new NegativeNumberError();
      expect(error.message).toBe(
        'Factorial is not defined for negative numbers'
      );
      expect(error.name).toBe('NegativeNumberError');
      expect(error).toBeInstanceOf(Error);
      expect(error).toBeInstanceOf(NegativeNumberError);
    });

    it('should create error with custom message', () => {
      const customMessage = 'Custom negative number error';
      const error = new NegativeNumberError(customMessage);
      expect(error.message).toBe(customMessage);
      expect(error.name).toBe('NegativeNumberError');
      expect(error).toBeInstanceOf(Error);
      expect(error).toBeInstanceOf(NegativeNumberError);
    });

    it('should have proper stack trace', () => {
      const error = new NegativeNumberError();
      expect(error.stack).toBeDefined();
      expect(typeof error.stack).toBe('string');
    });

    it('should handle Error.captureStackTrace when available', () => {
      // This tests the conditional captureStackTrace call
      const originalCaptureStackTrace = Error.captureStackTrace;
      const mockCaptureStackTrace = jest.fn();
      Error.captureStackTrace = mockCaptureStackTrace;

      new NegativeNumberError();
      expect(mockCaptureStackTrace).toHaveBeenCalledTimes(1);

      // Restore original
      Error.captureStackTrace = originalCaptureStackTrace;
    });

    it('should handle missing Error.captureStackTrace gracefully', () => {
      // This tests the conditional when captureStackTrace is not available
      const originalCaptureStackTrace = Error.captureStackTrace;
      // @ts-expect-error - intentionally setting to undefined for testing
      Error.captureStackTrace = undefined;

      expect(() => new NegativeNumberError()).not.toThrow();

      // Restore original
      Error.captureStackTrace = originalCaptureStackTrace;
    });
  });

  describe('inheritance', () => {
    it('should be throwable', () => {
      expect(() => {
        throw new NegativeNumberError();
      }).toThrow(NegativeNumberError);
    });

    it('should be catchable as Error', () => {
      try {
        throw new NegativeNumberError('test message');
      } catch (error) {
        expect(error).toBeInstanceOf(Error);
        expect(error).toBeInstanceOf(NegativeNumberError);
        expect((error as NegativeNumberError).message).toBe('test message');
      }
    });
  });
});

describe('factorial function', () => {
  describe('valid inputs', () => {
    it('should return 1 for factorial(0)', () => {
      expect(factorial(0)).toBe(1);
    });

    it('should return 1 for factorial(1)', () => {
      expect(factorial(1)).toBe(1);
    });

    it('should return 2 for factorial(2)', () => {
      expect(factorial(2)).toBe(2);
    });

    it('should return 6 for factorial(3)', () => {
      expect(factorial(3)).toBe(6);
    });

    it('should return 24 for factorial(4)', () => {
      expect(factorial(4)).toBe(24);
    });

    it('should return 120 for factorial(5)', () => {
      expect(factorial(5)).toBe(120);
    });

    it('should return 720 for factorial(6)', () => {
      expect(factorial(6)).toBe(720);
    });

    it('should return 5040 for factorial(7)', () => {
      expect(factorial(7)).toBe(5040);
    });

    it('should handle larger numbers correctly', () => {
      expect(factorial(10)).toBe(3628800);
    });

    it('should handle decimal numbers as integers', () => {
      expect(factorial(5.0)).toBe(120);
      expect(factorial(3.0)).toBe(6);
    });
  });

  describe('edge cases', () => {
    it('should handle boundary values', () => {
      expect(factorial(0)).toBe(1); // 0! = 1 by definition
      expect(factorial(1)).toBe(1); // 1! = 1
    });

    it('should handle negative zero', () => {
      expect(factorial(-0)).toBe(1); // -0 is treated as 0
    });
  });

  describe('invalid inputs', () => {
    it('should throw NegativeNumberError for negative numbers', () => {
      expect(() => factorial(-1)).toThrow(NegativeNumberError);
      expect(() => factorial(-1)).toThrow(
        'Factorial is not defined for negative numbers'
      );
    });

    it('should throw NegativeNumberError for larger negative numbers', () => {
      expect(() => factorial(-5)).toThrow(NegativeNumberError);
      expect(() => factorial(-5)).toThrow(
        'Factorial is not defined for negative numbers'
      );
    });

    it('should throw NegativeNumberError for negative decimal numbers', () => {
      expect(() => factorial(-0.5)).toThrow(NegativeNumberError);
      expect(() => factorial(-0.5)).toThrow(
        'Factorial is not defined for negative numbers'
      );
    });

    it('should throw NegativeNumberError for very small negative numbers', () => {
      expect(() => factorial(-0.001)).toThrow(NegativeNumberError);
    });
  });
});

describe('loop function', () => {
  describe('valid inputs', () => {
    it('should return 1 for loop(0)', () => {
      expect(loop(0)).toBe(1);
    });

    it('should return 1 for loop(1)', () => {
      expect(loop(1)).toBe(1);
    });

    it('should return 2 for loop(2)', () => {
      expect(loop(2)).toBe(2);
    });

    it('should return 6 for loop(3)', () => {
      expect(loop(3)).toBe(6);
    });

    it('should return 24 for loop(4)', () => {
      expect(loop(4)).toBe(24);
    });

    it('should return 120 for loop(5)', () => {
      expect(loop(5)).toBe(120);
    });

    it('should return 720 for loop(6)', () => {
      expect(loop(6)).toBe(720);
    });

    it('should return 5040 for loop(7)', () => {
      expect(loop(7)).toBe(5040);
    });

    it('should handle larger numbers correctly', () => {
      expect(loop(10)).toBe(3628800);
    });

    it('should handle decimal numbers', () => {
      expect(loop(5.0)).toBe(120);
      expect(loop(3.0)).toBe(6);
    });
  });

  describe('edge cases', () => {
    it('should handle boundary values', () => {
      expect(loop(0)).toBe(1); // 0! = 1 by definition
      expect(loop(1)).toBe(1); // 1! = 1
    });

    it('should handle negative zero', () => {
      expect(loop(-0)).toBe(1); // -0 is treated as 0
    });

    it('should handle decimal inputs with while loop behavior', () => {
      // Test the actual behavior of the while loop with decimals
      expect(loop(2.5)).toBeCloseTo(3.75, 2); // 2.5 * 1.5 = 3.75
      expect(loop(3.7)).toBeCloseTo(16.983, 2); // 3.7 * 2.7 * 1.7 ≈ 16.983
    });
  });

  describe('invalid inputs', () => {
    it('should throw NegativeNumberError for negative numbers', () => {
      expect(() => loop(-1)).toThrow(NegativeNumberError);
      expect(() => loop(-1)).toThrow(
        'Factorial is not defined for negative numbers'
      );
    });

    it('should throw NegativeNumberError for larger negative numbers', () => {
      expect(() => loop(-5)).toThrow(NegativeNumberError);
      expect(() => loop(-5)).toThrow(
        'Factorial is not defined for negative numbers'
      );
    });

    it('should throw NegativeNumberError for negative decimal numbers', () => {
      expect(() => loop(-0.5)).toThrow(NegativeNumberError);
      expect(() => loop(-0.5)).toThrow(
        'Factorial is not defined for negative numbers'
      );
    });

    it('should throw NegativeNumberError for very small negative numbers', () => {
      expect(() => loop(-0.001)).toThrow(NegativeNumberError);
    });
  });
});

describe('function comparison', () => {
  describe('equivalent results for integer inputs', () => {
    test.each([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10])(
      'factorial and loop should return same results for %i',
      (num: number) => {
        expect(factorial(num)).toBe(loop(num));
      }
    );
  });

  describe('error consistency', () => {
    it('both functions should throw same error type for negative numbers', () => {
      expect(() => factorial(-1)).toThrow(NegativeNumberError);
      expect(() => loop(-1)).toThrow(NegativeNumberError);
    });

    it('both functions should throw same error message', () => {
      expect(() => factorial(-5)).toThrow(
        'Factorial is not defined for negative numbers'
      );
      expect(() => loop(-5)).toThrow(
        'Factorial is not defined for negative numbers'
      );
    });

    it('both functions should handle negative zero consistently', () => {
      expect(factorial(-0)).toBe(loop(-0));
      expect(factorial(-0)).toBe(1);
    });
  });
});

describe('module exports', () => {
  it('should export factorial function', () => {
    expect(typeof factorial).toBe('function');
    expect(factorial.name).toBe('factorial');
  });

  it('should export loop function', () => {
    expect(typeof loop).toBe('function');
    expect(loop.name).toBe('loop');
  });

  it('should export NegativeNumberError class', () => {
    expect(typeof NegativeNumberError).toBe('function');
    expect(NegativeNumberError.name).toBe('NegativeNumberError');
    expect(NegativeNumberError.prototype).toBeInstanceOf(Object);
    expect(Object.getPrototypeOf(NegativeNumberError.prototype)).toBe(
      Error.prototype
    );
  });

  it('should export all three items', () => {
    // Test that all exports are available
    expect(factorial).toBeDefined();
    expect(loop).toBeDefined();
    expect(NegativeNumberError).toBeDefined();

    // Verify they are the correct types
    expect(typeof factorial).toBe('function');
    expect(typeof loop).toBe('function');
    expect(typeof NegativeNumberError).toBe('function');
  });
});

describe('comprehensive coverage tests', () => {
  describe('all code paths in factorial', () => {
    it('should cover n < 0 condition', () => {
      expect(() => factorial(-1)).toThrow();
    });

    it('should cover n === 0 condition', () => {
      expect(factorial(0)).toBe(1);
    });

    it('should cover n === 1 condition', () => {
      expect(factorial(1)).toBe(1);
    });

    it('should cover recursive case', () => {
      expect(factorial(3)).toBe(6); // Tests n * factorial(n - 1)
    });
  });

  describe('all code paths in loop', () => {
    it('should cover n < 0 condition', () => {
      expect(() => loop(-1)).toThrow();
    });

    it('should cover while loop never executed (n <= 1)', () => {
      expect(loop(0)).toBe(1);
      expect(loop(1)).toBe(1);
    });

    it('should cover while loop executed multiple times', () => {
      expect(loop(4)).toBe(24); // Tests while (n > 1) loop
    });
  });

  describe('all code paths in NegativeNumberError', () => {
    it('should cover default message path', () => {
      const error = new NegativeNumberError();
      expect(error.message).toBe(
        'Factorial is not defined for negative numbers'
      );
    });

    it('should cover custom message path', () => {
      const error = new NegativeNumberError('custom');
      expect(error.message).toBe('custom');
    });

    it('should cover captureStackTrace availability check', () => {
      // This ensures the if condition for Error.captureStackTrace is tested
      expect(() => new NegativeNumberError()).not.toThrow();
    });
  });
});
