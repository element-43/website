import { type FC } from 'react';
import styled from 'styled-components';

// components
import Footer from '@/platform/components/Footer';
import Header from '@/platform/components/Header';
import MobileHeader from '@/platform/components/MobileHeader';

// constants
import { SITE_NAME } from '@/platform/constants';
import { PROFILE } from '@/content/constants';

// defaults
import { breakpoints, media, palette } from '@/platform/defaults';

// hooks
import { useMediaQuery, usePageTitle } from '@/platform/hooks';

// types
import type { Props } from './types';

const Content = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  margin: 0 auto;
  max-width: 56rem;
  padding: 1.4rem 1.4rem 0;
  width: 100%;

  ${media.tabletAndUp`
    padding: 3rem 3rem 0;
  `}
`;
const Main = styled.main`
  flex: 1;
`;
const Wrapper = styled.div`
  background-color: ${palette.greyScale.white};
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 100vh;
  width: 100%;

  ${media.tabletAndUp`
    flex-direction: row;
  `}
`;

/**
 * The frame every page sits in: the right header for the viewport, the document metadata, and the footer.
 */
const Page: FC<Props> = ({ children, description = PROFILE.tagline, title }) => {
  const isTabletAndUp = useMediaQuery(`(min-width: ${breakpoints.tablet + 1}px)`);
  const documentTitle = title === SITE_NAME ? SITE_NAME : `${SITE_NAME} - ${title}`;

  usePageTitle(title);

  return (
    <Wrapper>
      <title>{documentTitle}</title>
      <meta content={description} name="description" />
      <meta content={description} property="og:description" />
      <meta content={documentTitle} property="og:title" />
      <meta content="website" property="og:type" />
      <meta content="summary" name="twitter:card" />
      <meta content={description} name="twitter:description" />
      <meta content={documentTitle} name="twitter:title" />

      {isTabletAndUp ? <Header /> : <MobileHeader />}

      <Content>
        <Main>{children}</Main>
        <Footer />
      </Content>
    </Wrapper>
  );
};

export default Page;
