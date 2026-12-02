import { type FC, useId, useMemo } from 'react';
import styled from 'styled-components';

// defaults
import { palette } from '@/platform/defaults';

// types
import type { Props } from './types';

// utilities
import { createPixelGrid, createTakeOverAnimation } from './utilities';

/** Odd, so there is a true centre cell for the fill to start from. */
const COLUMNS = 9;

/** Long enough to show the white tip for one beat before the cell turns over. */
const TAKE_OVER_MS = 110;

const Pixel = styled.rect<{ $color: string; $delayMs: number }>`
  fill: ${({ $color }) => $color};
  opacity: 0;

  /* The link or button is the hover target, not just the glyph, so the whole control reacts. */
  a:hover &,
  button:hover &,
  svg:hover & {
    animation: ${TAKE_OVER_MS}ms linear ${({ $delayMs }) => $delayMs}ms forwards
      ${({ $color }) => createTakeOverAnimation($color)};
  }
`;
const Root = styled.svg<{ $color?: string; $hoverColor?: string; $size?: string }>`
  display: block;
  height: ${({ $size }) => $size ?? '1rem'};
  width: auto;

  > path {
    fill: ${({ $color }) => $color ?? palette.greyScale.black};
    ${({ $hoverColor }) => $hoverColor && `transition: fill 240ms steps(4);`}
  }

  ${({ $hoverColor }) =>
    $hoverColor &&
    `
    &:hover > path {
      fill: ${$hoverColor};
    }
  `}
`;

/**
 * The base SVG every icon is drawn with. Given a `pixelColor`, hovering floods the glyph with pixels from the
 * centre outwards — clipped to the glyph's own path, so the counters and cut-outs in a logo stay empty.
 */
const Svg: FC<Props> = ({ className, color, hoverColor, path, pixelColor, size, viewBox }) => {
  // `useId` can emit colons, which are awkward inside a url() reference.
  const clipId = `glyph-${useId().replace(/:/g, '')}`;
  const cells = useMemo(() => (pixelColor ? createPixelGrid(viewBox, COLUMNS) : []), [pixelColor, viewBox]);

  return (
    <Root
      $color={color}
      $hoverColor={hoverColor}
      $size={size}
      className={className}
      viewBox={viewBox}
      xmlns="http://www.w3.org/2000/svg"
    >
      {pixelColor && (
        <defs>
          <clipPath id={clipId}>
            <path d={path} />
          </clipPath>
        </defs>
      )}

      <path d={path} />

      {pixelColor && (
        <g clipPath={`url(#${clipId})`}>
          {cells.map(({ delayMs, height, width, x, y }, index) => (
            <Pixel
              $color={pixelColor}
              $delayMs={delayMs}
              height={height}
              key={`svg__pixel-${index}`}
              width={width}
              x={x}
              y={y}
            />
          ))}
        </g>
      )}
    </Root>
  );
};

export default Svg;
