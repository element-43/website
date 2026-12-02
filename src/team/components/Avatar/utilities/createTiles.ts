// types
import type { Tile } from '@/team/components/Avatar/types';

/** Knuth's multiplicative constant, used to shuffle the tiles without a random number generator. */
const HASH = 2654435761;
/** How long between one tile being picked away and the next. */
const STEP_MS = 6;

/**
 * Builds the grid of tiles that covers a photo, each with the moment it gets picked away. The order is a
 * deterministic shuffle rather than a sweep, so the photo surfaces in patches the way a mosaic comes apart —
 * and so it is identical on every render.
 * @param {number} columns - how many tiles across, and down.
 * @returns {Tile[]} the tiles, in reading order.
 */
const createTiles = (columns: number): Tile[] => {
  const count = columns * columns;
  const order = Array.from({ length: count }, (_, index) => index).sort(
    (a, b) => ((a * HASH) % count) - ((b * HASH) % count)
  );
  const positions = new Map(order.map((index, position) => [index, position]));

  return Array.from({ length: count }, (_, index) => ({
    delayMs: (positions.get(index) ?? 0) * STEP_MS,
    left: (index % columns) * (100 / columns),
    tone: (Math.imul(index, HASH) >>> 0) % 3,
    top: Math.floor(index / columns) * (100 / columns),
  }));
};

export default createTiles;
