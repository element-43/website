import { type FC, type MouseEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import styled, { css, keyframes } from 'styled-components';

// components
import { BannerLogoIcon, CrossIcon, MenuIcon } from '@/platform/components/icons';
import IconButton from '@/platform/components/IconButton';
import SocialLinks from '@/platform/components/SocialLinks';

// constants
import { MENU_ITEMS } from '@/platform/constants';
import { COMPANY } from '@/content/constants';

// defaults
import { palette } from '@/platform/defaults';

// hooks
import { usePrevious, useStore } from '@/platform/hooks';

const fadeInAnimation = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;
const fadeOutAnimation = keyframes`
  from { opacity: 1; }
  to { opacity: 0; }
`;
const growInAnimation = keyframes`
  from { height: 100%; left: 0; top: 0; width: 100%; }
  to { height: 0; left: 50%; top: 50%; width: 0; }
`;
const growOutAnimation = keyframes`
  from { height: 0; left: 50%; top: 50%; width: 0; }
  to { height: 100%; left: 0; top: 0; width: 100%; }
`;
const MenuContainer = styled.div<{ $open: boolean; $prevOpen: boolean | undefined }>`
  align-items: flex-end;
  display: none;
  flex: 1;
  flex-direction: column;
  margin: 2rem 2rem 0;
  position: relative;
  ${({ $open, $prevOpen }) => {
    if ($prevOpen === undefined || $prevOpen === $open) {
      return '';
    }

    return $open
      ? css`
          animation: 250ms 250ms forwards ${fadeInAnimation};
          display: flex;
          opacity: 0;
        `
      : css`
          animation: 250ms forwards ${fadeOutAnimation};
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
  background-color: ${palette.brand.purple500};
  display: none;
  position: fixed;
  z-index: 9999;
  ${({ $open, $prevOpen }) => {
    if ($prevOpen === undefined || $prevOpen === $open) {
      return '';
    }

    return $open
      ? css`
          animation: 250ms forwards ${growOutAnimation};
          display: flex;
          height: 0;
          left: 50%;
          top: 50%;
          width: 0;
        `
      : css`
          animation: 250ms 250ms forwards ${growInAnimation};
          display: flex;
          height: 100%;
          left: 0;
          top: 0;
          width: 100%;
        `;
  }}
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
  const handleMenuClick = (route: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();

    closeMenu();
    void navigate(route);
  };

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
        <MenuContainer $open={open} $prevOpen={prevOpen}>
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
