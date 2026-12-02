import { type FC, useEffect, useMemo, useRef, useState } from 'react';
import styled, { css, keyframes } from 'styled-components';

// defaults
import { palette } from '@/platform/defaults';

// types
import type { Props } from './types';

// utilities
import { createTiles } from '@/platform/utilities';

const COLUMNS = 12;
/** The tile is either there or it is not — no fade, or it stops reading as a pixel. */
const PICK_MS = 32;
const TONES = [palette.brand.purple400, palette.brand.purple500, palette.brand.purple600];

const pickAwayAnimation = keyframes`
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
`;
const Image = styled.img`
  display: block;
  height: 100%;
  object-fit: cover;
  width: 100%;
`;
const Tile = styled.span<{ $delayMs: number; $height: number; $revealed: boolean; $tone: number; $width: number }>`
  background-color: ${({ $tone }) => TONES[$tone] ?? palette.brand.purple500};
  display: block;
  /* The extra pixel closes the sub-pixel seams that would otherwise leak the photo through the cover. */
  height: calc(${({ $height }) => $height}% + 1px);
  /**
   * The settled state is declared rather than left to the animation's fill, so a tile whose animation never
   * runs cannot stay stuck over the photo.
   */
  opacity: ${({ $revealed }) => ($revealed ? 0 : 1)};
  position: absolute;
  width: calc(${({ $width }) => $width}% + 1px);

  ${({ $delayMs, $revealed }) =>
    $revealed &&
    css`
      animation: ${PICK_MS}ms steps(1) ${$delayMs}ms both ${pickAwayAnimation};
    `}
`;
const Wrapper = styled.div`
  aspect-ratio: 1;
  border: 0.15rem solid ${palette.greyScale.black};
  box-shadow: 0.3rem 0.3rem 0 ${palette.brand.purple500};
  flex-shrink: 0;
  overflow: hidden;
  position: relative;
  width: 7rem;
`;

const Avatar: FC<Props> = ({ alt, className, src }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState<boolean>(false);
  const tiles = useMemo(() => createTiles(COLUMNS), []);

  // Hold the cover until the card is actually on screen, so the reveal is not missed while scrolling to it.
  useEffect(() => {
    const element = wrapperRef.current;

    if (!element || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);

      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some(({ isIntersecting }) => isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <Wrapper className={className} ref={wrapperRef}>
      <Image alt={alt} height={1068} loading="lazy" src={`${import.meta.env.BASE_URL}${src}`} width={1068} />
      {tiles.map(({ delayMs, height, left, tone, top, width }, index) => (
        <Tile
          $delayMs={delayMs}
          $height={height}
          $revealed={revealed}
          $tone={tone}
          $width={width}
          aria-hidden="true"
          key={`avatar__tile-${index}`}
          style={{ left: `${left}%`, top: `${top}%` }}
        />
      ))}
    </Wrapper>
  );
};

export default Avatar;
