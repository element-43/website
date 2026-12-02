import { type FC } from 'react';
import { Link, useLocation } from 'react-router';
import styled from 'styled-components';

// components
import { BannerLogoIcon } from '@/platform/icons';
import SocialLinks from '@/platform/components/SocialLinks';

// constants
import { MENU_ITEMS } from '@/platform/constants';
import { COMPANY } from '@/content/constants';

// defaults
import { palette } from '@/platform/defaults';

const HomeLink = styled(Link)`
  margin: 0 0 2rem;
`;
const Inner = styled.div`
  display: flex;
  flex-direction: column;
  /* pinned to the viewport, so the social links stay in view however long the page gets */
  height: 100vh;
  justify-content: space-between;
  overflow-y: auto;
  position: sticky;
  top: 0;
`;
const MenuContainer = styled.div`
  align-items: center;
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: flex-start;
  padding: 2rem 1rem 0;
`;
const MenuItemLink = styled(Link)<{ $active: boolean }>`
  color: ${({ $active }) => ($active ? palette.brand.green300 : palette.greyScale.white)};
  font-size: 1.7rem;
  line-height: 2.3rem;
  padding: 0 0 0 1.4rem;
  position: relative;

  &::before {
    content: '${({ $active }) => ($active ? '>' : '')}';
    left: 0;
    position: absolute;
  }
`;
const Navigation = styled.nav`
  align-items: flex-start;
  display: flex;
  flex-direction: column;
  margin: 0 auto 1rem;
  padding: 0;
  width: fit-content;
`;
const Aside = styled.div`
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  gap: 1rem;
  padding: 1rem 0 0;
`;
const Hint = styled.small`
  color: ${palette.brand.purple300};
  display: block;
  font-size: 0.9rem;
  padding: 0 0 1.5rem;
  text-align: center;
`;
const Tagline = styled.p`
  color: ${palette.brand.purple300};
  font-size: 1rem;
  line-height: 1.2rem;
  margin: 0 0 2rem;
  text-align: center;
`;
const Wrapper = styled.header`
  background-color: ${palette.brand.purple500};
  flex-shrink: 0;
  max-width: 25rem;
  width: 30%;
`;

/**
 * The tablet-and-up sidebar.
 */
const Header: FC = () => {
  const { pathname } = useLocation();

  return (
    <Wrapper>
      <Inner>
        <MenuContainer>
          <HomeLink aria-label={COMPANY.legalName} to="/">
            <BannerLogoIcon color={palette.greyScale.white} hoverColor={palette.brand.green500} size="4rem" />
          </HomeLink>
          <Tagline>{COMPANY.tagline}</Tagline>
          <Navigation>
            {MENU_ITEMS.map(({ route, title }) => (
              <MenuItemLink $active={pathname === (route as string)} key={`header__menu-item-${route}`} to={route}>
                {title}
              </MenuItemLink>
            ))}
          </Navigation>
        </MenuContainer>
        <Aside>
          <SocialLinks size="2.4rem" />
          <Hint>Press ` for a terminal</Hint>
        </Aside>
      </Inner>
    </Wrapper>
  );
};

export default Header;
