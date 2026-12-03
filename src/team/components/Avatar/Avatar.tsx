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
/**
 * How long the cover is allowed to wait for the observer. A tab that is not being rendered — opened in the
 * background, or behind another window — is never told its contents intersect anything, so without this the
 * photo stays covered for as long as the page is open.
 */
const FALLBACK_MS = 2500;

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
const Tile = styled.span<{
  $delayMs: number;
  $height: number;
  $picking: boolean;
  $revealed: boolean;
  $tone: number;
  $width: number;
}>`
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

  ${({ $delayMs, $picking }) =>
    $picking &&
    css`
      /**
       * The fill only covers the delay, and the whole declaration is withdrawn once the pick is over, so
       * the opacity above is what the tile settles on. Neither fill can be trusted to land it there: a tab
       * that is not being rendered never starts its animations, which leaves a backwards fill holding the
       * start state for good, and a forwards fill outranks the opacity for as long as it is declared.
       */
      animation: ${PICK_MS}ms steps(1) ${$delayMs}ms backwards ${pickAwayAnimation};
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
  const [settled, setSettled] = useState<boolean>(false);
  const tiles = useMemo(() => createTiles(COLUMNS), []);
  const pickMs = useMemo(() => Math.max(...tiles.map(({ delayMs }) => delayMs)) + PICK_MS, [tiles]);
  const picking = revealed && !settled;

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

    const fallback = window.setTimeout(() => {
      setRevealed(true);
      observer.disconnect();
    }, FALLBACK_MS);

    return () => {
      window.clearTimeout(fallback);
      observer.disconnect();
    };
  }, []);

  // The pick is a window, not a destination. Once it has had its time the animation is taken away again and
  // the tiles fall onto the opacity they declare, whether or not the browser ever got round to running them.
  useEffect(() => {
    if (!picking) {
      return;
    }

    const timeout = window.setTimeout(() => setSettled(true), pickMs);

    return () => window.clearTimeout(timeout);
  }, [pickMs, picking]);

  return (
    <Wrapper className={className} ref={wrapperRef}>
      <Image alt={alt} height={1068} loading="lazy" src={`${import.meta.env.BASE_URL}${src}`} width={1068} />
      {tiles.map(({ delayMs, height, left, tone, top, width }, index) => (
        <Tile
          $delayMs={delayMs}
          $height={height}
          $picking={picking}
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
