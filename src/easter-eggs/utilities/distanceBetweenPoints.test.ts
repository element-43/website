import { describe, expect, it } from 'vitest';

// utilities
import distanceBetweenPoints from './distanceBetweenPoints';

describe('distanceBetweenPoints()', () => {
  it('should return zero for the same point', () => {
    expect(distanceBetweenPoints(10, 10, 10, 10)).toBe(0);
  });

  it('should measure a 3-4-5 triangle', () => {
    expect(distanceBetweenPoints(0, 0, 3, 4)).toBe(5);
  });

  it('should ignore the direction of travel', () => {
    expect(distanceBetweenPoints(3, 4, 0, 0)).toBe(5);
  });
});
