interface PixelCell {
  /**
   * How long after the hover begins this cell appears.
   */
  delayMs: number;
  height: number;
  /**
   * How many rings out from the centre the cell sits. Cells in the same ring land within one jitter of each
   * other, and always before any cell in the ring outside them.
   */
  ring: number;
  width: number;
  x: number;
  y: number;
}

export default PixelCell;
