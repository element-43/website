import { describe, expect, it } from 'vitest';

// utilities
import createPixelGrid from './createPixelGrid';

describe('createPixelGrid()', () => {
  it('should tile the viewBox exactly', () => {
    const cells = createPixelGrid('0 0 90 90', 9);

    expect(cells).toHaveLength(81);
    expect(cells[0]).toMatchObject({ height: 10, width: 10, x: 0, y: 0 });
    expect(cells[80]).toMatchObject({ x: 80, y: 80 });
  });

  it('should honour a viewBox origin that is not zero', () => {
    const [first] = createPixelGrid('10 20 90 90', 9);

    expect(first).toMatchObject({ x: 10, y: 20 });
  });

  it('should ring the cells outwards from the centre', () => {
    const cells = createPixelGrid('0 0 90 90', 9);

    expect(cells[40]?.ring).toBe(0);
    expect(cells[0]?.ring).toBe(4);
    expect(Math.max(...cells.map(({ ring }) => ring))).toBe(4);
  });

  it('should finish every ring before the next one starts', () => {
    const cells = createPixelGrid('0 0 90 90', 9);
    const rings = [...new Set(cells.map(({ ring }) => ring))].sort((a, b) => a - b);

    rings.slice(0, -1).forEach((ring, index) => {
      const latest = Math.max(...cells.filter((cell) => cell.ring === ring).map(({ delayMs }) => delayMs));
      const earliest = Math.min(
        ...cells.filter((cell) => cell.ring === rings[index + 1]).map(({ delayMs }) => delayMs)
      );

      expect(latest).toBeLessThan(earliest);
    });
  });

  it('should stagger the cells within a ring, rather than landing them together', () => {
    const cells = createPixelGrid('0 0 90 90', 9);
    const outerDelays = cells.filter(({ ring }) => ring === 2).map(({ delayMs }) => delayMs);

    expect(new Set(outerDelays).size).toBeGreaterThan(1);
  });

  it('should be deterministic, so a re-render does not reshuffle the fill', () => {
    expect(createPixelGrid('0 0 90 90', 9)).toEqual(createPixelGrid('0 0 90 90', 9));
  });

  it('should keep rows roughly square for a non-square viewBox', () => {
    expect(createPixelGrid('0 0 90 45', 9)).toHaveLength(45);
  });

  it('should return nothing for a degenerate viewBox', () => {
    expect(createPixelGrid('0 0 0 0', 9)).toHaveLength(0);
    expect(createPixelGrid('nonsense', 9)).toHaveLength(0);
  });
});
