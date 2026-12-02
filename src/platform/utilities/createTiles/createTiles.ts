// types
import type { Tile } from '@/platform/types';

/** Knuth's multiplicative constant, used to shuffle the tiles without a random number generator. */
const HASH = 2654435761;

/**
 * Builds a grid of tiles, each with the moment it turns over. The order is a deterministic shuffle rather
 * than a sweep, so whatever is underneath surfaces in patches the way a mosaic comes apart — and so it is
 * identical on every render, which keeps it testable and stops a re-render reshuffling mid-animation.
 * @param {number} columns - how many tiles across.
 * @param {number} rows - how many tiles down. Defaults to `columns`, giving a square grid.
 * @param {number} stepMs - how long between one tile turning over and the next.
 * @returns {Tile[]} the tiles, in reading order.
 */
const createTiles = (columns: number, rows: number = columns, stepMs = 6): Tile[] => {
  const count = columns * rows;
  const order = Array.from({ length: count }, (_, index) => index).sort(
    (a, b) => ((a * HASH) % count) - ((b * HASH) % count)
  );
  const positions = new Map(order.map((index, position) => [index, position]));

  return Array.from({ length: count }, (_, index) => ({
    delayMs: (positions.get(index) ?? 0) * stepMs,
    height: 100 / rows,
    left: (index % columns) * (100 / columns),
    tone: (Math.imul(index, HASH) >>> 0) % 3,
    top: Math.floor(index / columns) * (100 / rows),
    width: 100 / columns,
  }));
};

export default createTiles;
