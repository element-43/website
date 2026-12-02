// types
import type { PixelCell } from '@/platform/components/Svg/types';

/** Each ring out from the centre lands this long after the one inside it. */
const STEP_MS = 55;
/**
 * Cells in the same ring are nudged apart by up to this much, so a ring arrives as a ragged edge rather than
 * a clean square. Kept below `STEP_MS` so a ring still always finishes before the next one starts.
 */
const JITTER_MS = [0, 16, 32, 48];

/**
 * Lays a grid of cells over a viewBox and gives each one a delay based on how many rings it sits from the
 * centre, so a hover fills the glyph outwards rather than all at once.
 * @param {string} viewBox - the SVG viewBox, as "minX minY width height".
 * @param {number} columns - how many cells across. Odd numbers give a true centre cell.
 * @returns {PixelCell[]} the cells, in reading order.
 */
const createPixelGrid = (viewBox: string, columns: number): PixelCell[] => {
  const [minX = 0, minY = 0, width = 0, height = 0] = viewBox.trim().split(/\s+/).map(Number);

  if (!width || !height) {
    return [];
  }

  const cellWidth = width / columns;
  const rows = Math.max(1, Math.round((height / width) * columns));
  const cellHeight = height / rows;
  const centreColumn = (columns - 1) / 2;
  const centreRow = (rows - 1) / 2;
  const cells: PixelCell[] = [];

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      // Chebyshev distance, so the rings are squares rather than circles.
      const ring = Math.round(Math.max(Math.abs(column - centreColumn), Math.abs(row - centreRow)));
      // Deterministic, so the same cell always gets the same nudge across renders and snapshots.
      const jitter = JITTER_MS[(column * 7 + row * 13) % JITTER_MS.length] ?? 0;

      cells.push({
        delayMs: ring * STEP_MS + jitter,
        height: cellHeight,
        ring,
        width: cellWidth,
        x: minX + column * cellWidth,
        y: minY + row * cellHeight,
      });
    }
  }

  return cells;
};

export default createPixelGrid;
