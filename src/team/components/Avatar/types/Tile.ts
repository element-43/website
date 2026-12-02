interface Tile {
  /**
   * How long after the reveal starts this tile is picked away.
   */
  delayMs: number;
  left: number;
  top: number;
  /**
   * A deterministic 0, 1 or 2, used to vary the shade so the cover is not a flat block.
   */
  tone: number;
}

export default Tile;
