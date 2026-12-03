import { type FC, type MouseEvent, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import styled, { css, keyframes } from 'styled-components';

// components
import { BannerLogoIcon, CrossIcon, MenuIcon } from '@/platform/icons';
import IconButton from '@/platform/components/IconButton';
import SocialLinks from '@/platform/components/SocialLinks';

// constants
import { MENU_ITEMS } from '@/platform/constants';
import { COMPANY } from '@/content/constants';

// defaults
import { palette } from '@/platform/defaults';

// hooks
import { usePrevious, useStore } from '@/platform/hooks';

// utilities
import { createTiles } from '@/platform/utilities';

/** Roughly square tiles on a phone-shaped viewport. */
const CURTAIN_COLUMNS = 8;
const CURTAIN_ROWS = 16;
const CURTAIN_STEP_MS = 3;
/** Short, but long enough for the browser to schedule properly; `steps(1)` keeps the flip hard. */
const TILE_MS = 32;
/** How long a tile holds its own shade before resolving to the curtain's. */
const TONE_MS = 180;
const CURTAIN_MS = (CURTAIN_COLUMNS * CURTAIN_ROWS - 1) * CURTAIN_STEP_MS;
const CONTENT_MS = 200;
/** How long each direction is given before the animation is withdrawn and the declared state takes over. */
const OPEN_SETTLE_MS = Math.max(CURTAIN_MS + TILE_MS + TONE_MS, CURTAIN_MS + CONTENT_MS);
const CLOSE_SETTLE_MS = CONTENT_MS + CURTAIN_MS + TILE_MS;
const TONES = [palette.brand.purple400, palette.brand.purple500, palette.brand.purple600];

const fadeInAnimation = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;
const fadeOutAnimation = keyframes`
  from { opacity: 1; visibility: visible; }
  to { opacity: 0; visibility: hidden; }
`;
const tileInAnimation = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;
const tileOutAnimation = keyframes`
  from { opacity: 1; }
  to { opacity: 0; }
`;
/**
 * The shades are how the curtain assembles, not how it ends up. A tile arrives in its own and then resolves
 * to the curtain's, so the finished menu is one flat colour rather than the patchwork the tiles came in as.
 * Built once per shade at module scope, since a keyframes built during render is a new animation every time.
 */
const TONE_ANIMATIONS = TONES.map(
  (tone) => keyframes`
    from { background-color: ${tone}; }
    to { background-color: ${palette.brand.purple500}; }
  `
);
const Curtain = styled.div<{ $open: boolean }>`
  bottom: 0;
  left: 0;
  overflow: hidden;
  position: absolute;
  right: 0;
  top: 0;

  /**
   * Once every tile has landed, the curtain itself goes solid behind them. The tiles are opaque so this is
   * invisible in the normal case; it only matters if one of them fails to arrive, where it shows the brand
   * colour instead of a hole. On the way out it clears immediately, so the tiles still reveal the page.
   */
  background-color: ${({ $open }) => ($open ? palette.brand.purple500 : 'transparent')};
  transition: background-color 0s ${({ $open }) => ($open ? `${CURTAIN_MS + TILE_MS}ms` : '0s')};
`;
const CurtainTile = styled.span<{
  $animating: boolean;
  $delayMs: number;
  $height: number;
  $left: number;
  $open: boolean;
  $tone: number;
  $top: number;
  $width: number;
}>`
  /* The curtain's own colour, so a tile that never animates is still part of a flat background. */
  background-color: ${palette.brand.purple500};
  display: block;
  /* The extra pixel closes the sub-pixel seams that would otherwise let the page show through. */
  height: calc(${({ $height }) => $height}% + 1px);
  left: ${({ $left }) => $left}%;
  /**
   * The settled state is declared rather than left to the animation's fill. A tile whose animation never
   * runs — a dropped frame, a backgrounded tab — would otherwise stay in its start state for good, which
   * shows up as a permanent hole in the curtain.
   */
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  position: absolute;
  top: ${({ $top }) => $top}%;
  width: calc(${({ $width }) => $width}% + 1px);
  ${({ $animating, $delayMs, $open, $tone }) => {
    if (!$animating) {
      return '';
    }

    // The fill covers the delay only, and the declaration is withdrawn once the curtain has had its time, so
    // every tile lands on the opacity and background above — which are already its settled values. Neither
    // fill can be trusted to land it there on its own: a tab that is not being rendered never starts its
    // animations, which leaves a backwards fill holding the start state for good, while a forwards fill
    // outranks the declared state for as long as it is declared, and a run the browser finishes without
    // committing its last frame then pins the tile where it started. Both show up as tiles left over the
    // page, in bands, when a hundred-odd of these animate at once.
    // Opening, the curtain goes up first and each tile's shade resolves straight after it lands — visible
    // while the curtain is still assembling, gone by the time the menu fades in. Closing, it waits for the
    // menu to fade before coming apart.
    return $open
      ? css`
          animation:
            ${TILE_MS}ms steps(1) ${$delayMs}ms backwards ${tileInAnimation},
            ${TONE_MS}ms steps(1) ${$delayMs + TILE_MS}ms backwards ${TONE_ANIMATIONS[$tone] ?? TONE_ANIMATIONS[1]};
        `
      : css`
          animation: ${TILE_MS}ms steps(1) ${CONTENT_MS + $delayMs}ms backwards ${tileOutAnimation};
        `;
  }}
`;
const MenuContainer = styled.div<{ $animating: boolean; $open: boolean; $prevOpen: boolean | undefined }>`
  align-items: flex-end;
  display: none;
  flex: 1;
  flex-direction: column;
  margin: 2rem 2rem 0;
  position: relative;
  z-index: 1;
  ${({ $animating, $open, $prevOpen }) => {
    if ($prevOpen === undefined || $prevOpen === $open) {
      return '';
    }

    // Settled: the menu is simply there or it is not, with nothing left running to say otherwise.
    if (!$animating) {
      return $open ? 'display: flex; opacity: 1;' : '';
    }

    return $open
      ? css`
          animation: ${CONTENT_MS}ms ${CURTAIN_MS}ms forwards ${fadeInAnimation};
          display: flex;
          opacity: 0;
        `
      : css`
          animation: ${CONTENT_MS}ms forwards ${fadeOutAnimation};
          display: flex;
          opacity: 1;
        `;
  }}
`;
const MenuIconContainer = styled.div`
  align-items: center;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  padding: 1.4rem;
`;
const MenuItemLink = styled.a`
  color: ${palette.greyScale.white};
  font-size: 2.6rem;
  line-height: 3.6rem;
`;
const Navigation = styled.nav`
  align-items: center;
  display: flex;
  flex-direction: column;
  margin: 2rem 0;
  padding: 0;
  width: 100%;
`;
const Overlay = styled.div<{ $open: boolean; $prevOpen: boolean | undefined }>`
  bottom: 0;
  display: none;
  left: 0;
  /* Once closed the curtain is transparent but still covers the page, so it must stop catching clicks. */
  pointer-events: ${({ $open }) => ($open ? 'auto' : 'none')};
  position: fixed;
  right: 0;
  top: 0;
  z-index: 9999;
  ${({ $open, $prevOpen }) => ($prevOpen === undefined || $prevOpen === $open ? '' : `display: flex;`)}
`;
const StyledSocialLinks = styled(SocialLinks)`
  align-items: flex-end;
  flex: 1;
  margin: 0 0 3rem;
  width: 100%;
`;
const Wrapper = styled.header`
  width: 100%;
`;

/**
 * The mobile-only header, with the full-screen menu overlay from the original design.
 */
const MobileHeader: FC = () => {
  const closeMenu = useStore((state) => state.closeMenu);
  const openMenu = useStore((state) => state.openMenu);
  const open = useStore((state) => state.menuOpen);
  const prevOpen = usePrevious<boolean | undefined>(open);
  const navigate = useNavigate();
  const tiles = useMemo(() => createTiles(CURTAIN_COLUMNS, CURTAIN_ROWS, CURTAIN_STEP_MS), []);
  const [settledOpen, setSettledOpen] = useState<boolean | undefined>(undefined);
  const animating = prevOpen !== undefined && prevOpen !== open && settledOpen !== open;
  const handleMenuClick = (route: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();

    closeMenu();
    void navigate(route);
  };

  // Each direction gets its own window and no longer. After it the animation is taken away and the curtain
  // is whatever it declares itself to be, so a run the browser never started cannot leave tiles behind.
  useEffect(() => {
    if (!animating) {
      return;
    }

    const timeout = window.setTimeout(() => setSettledOpen(open), open ? OPEN_SETTLE_MS : CLOSE_SETTLE_MS);

    return () => window.clearTimeout(timeout);
  }, [animating, open]);

  return (
    <Wrapper>
      <MenuIconContainer>
        <Link aria-label={COMPANY.legalName} to="/">
          <BannerLogoIcon color={palette.brand.purple500} hoverColor={palette.brand.green500} size="3.4rem" />
        </Link>
        <IconButton aria-label="Open menu" onClick={openMenu} type="button">
          <MenuIcon color={palette.brand.purple500} hoverColor={palette.brand.green500} size="2.4rem" />
        </IconButton>
      </MenuIconContainer>
      <Overlay $open={open} $prevOpen={prevOpen}>
        <Curtain $open={open} aria-hidden="true">
          {tiles.map(({ delayMs, height, left, tone, top, width }, index) => (
            <CurtainTile
              $animating={animating}
              $delayMs={delayMs}
              $height={height}
              $left={left}
              $open={open}
              $tone={tone}
              $top={top}
              $width={width}
              key={`mobile-header__curtain-tile-${index}`}
            />
          ))}
        </Curtain>
        <MenuContainer $animating={animating} $open={open} $prevOpen={prevOpen}>
          <IconButton aria-label="Close menu" onClick={closeMenu} type="button">
            <CrossIcon color={palette.greyScale.white} hoverColor={palette.brand.green500} size="2.4rem" />
          </IconButton>
          <Navigation>
            {MENU_ITEMS.map(({ route, title }) => (
              <MenuItemLink href={route} key={`mobile-header__menu-item-${route}`} onClick={handleMenuClick(route)}>
                {title}
              </MenuItemLink>
            ))}
          </Navigation>
          <StyledSocialLinks size="2.4rem" />
        </MenuContainer>
      </Overlay>
    </Wrapper>
  );
};

export default MobileHeader;
