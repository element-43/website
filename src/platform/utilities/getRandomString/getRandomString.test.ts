import { describe, expect, it } from 'vitest';

// utilities
import getRandomString from './getRandomString';

describe('getRandomString()', () => {
  it('should return a random string of length 5 by default', () => {
    expect(getRandomString()).toHaveLength(5);
  });

  it('should return a string of the length specified', () => {
    expect(getRandomString(15)).toHaveLength(15);
  });

  it('should only return alphabetical characters', () => {
    expect(getRandomString(50)).toMatch(/^[A-Za-z]+$/);
  });
});
