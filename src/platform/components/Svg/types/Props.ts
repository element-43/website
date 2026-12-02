interface Props {
  className?: string;
  color?: string;
  hoverColor?: string;
  /**
   * The glyph. Passed as a prop rather than as a child so it can also be used as the clip for the pixel fill.
   */
  path: string;
  /**
   * When set, hovering floods the glyph with pixels of this colour, from the centre out. Use a 300 shade.
   */
  pixelColor?: string;
  size?: string;
  viewBox: string;
}

export default Props;
