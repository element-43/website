interface Tile {
  /**
   * How long after the effect starts this tile turns over.
   */
  delayMs: number;
  /**
   * The tile's height, as a percentage of the container.
   */
  height: number;
  left: number;
  top: number;
  /**
   * A deterministic 0, 1 or 2, used to vary the shade so a cover is not a flat block.
   */
  tone: number;
  /**
   * The tile's width, as a percentage of the container.
   */
  width: number;
}

export default Tile;
