import { describe, expect, it } from 'vitest';

// utilities
import createTiles from './createTiles';

describe('createTiles()', () => {
  it('should build a square grid', () => {
    expect(createTiles(12)).toHaveLength(144);
  });

  it('should lay the tiles edge to edge across the whole area', () => {
    const tiles = createTiles(10);

    expect(tiles[0]).toMatchObject({ left: 0, top: 0 });
    expect(tiles[9]).toMatchObject({ left: 90, top: 0 });
    expect(tiles[99]).toMatchObject({ left: 90, top: 90 });
  });

  it('should give every tile a different moment to be picked away', () => {
    const delays = createTiles(12).map(({ delayMs }) => delayMs);

    expect(new Set(delays).size).toBe(delays.length);
  });

  it('should pick the tiles away out of order, rather than sweeping', () => {
    const tiles = createTiles(12);
    // A sweep would mean the delay only ever climbs as you walk the grid in reading order.
    const sweeps = tiles.every((tile, index) => index === 0 || tile.delayMs > (tiles[index - 1]?.delayMs ?? 0));

    expect(sweeps).toBe(false);
  });

  it('should start with one tile and end with the last', () => {
    const delays = createTiles(12).map(({ delayMs }) => delayMs);

    expect(Math.min(...delays)).toBe(0);
    expect(Math.max(...delays)).toBe((144 - 1) * 6);
  });

  it('should vary the tone so the cover is not a flat block', () => {
    expect(new Set(createTiles(12).map(({ tone }) => tone)).size).toBeGreaterThan(1);
  });

  it('should be deterministic, so a re-render does not reshuffle the cover', () => {
    expect(createTiles(12)).toEqual(createTiles(12));
  });
});
