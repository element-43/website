import { type FC } from 'react';
import { useLocation } from 'react-router';
import styled from 'styled-components';

// components
import Footer from '@/platform/components/Footer';
import Header from '@/platform/components/Header';
import MobileHeader from '@/platform/components/MobileHeader';
import StructuredData from '@/platform/components/StructuredData';

// constants
import { SHARE_IMAGE, SITE_DESCRIPTION, SITE_NAME } from '@/platform/constants';
import { COMPANY } from '@/content/constants';

// defaults
import { breakpoints, media, palette } from '@/platform/defaults';

// hooks
import { useMediaQuery, usePageTitle } from '@/platform/hooks';

// types
import type { Props } from './types';

// utilities
import { createAssetUrl, createCanonicalUrl, createStructuredData } from '@/platform/utilities';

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
const Page: FC<Props> = ({
  children,
  description = SITE_DESCRIPTION,
  noIndex = false,
  pageType,
  structuredData,
  title,
}) => {
  const isTabletAndUp = useMediaQuery(`(min-width: ${breakpoints.tablet + 1}px)`);
  const { pathname } = useLocation();
  const canonicalUrl = createCanonicalUrl(pathname);
  const documentTitle = title === SITE_NAME ? SITE_NAME : `${SITE_NAME} - ${title}`;
  const graph = createStructuredData({ canonicalUrl, description, nodes: structuredData, pageType, title });
  const shareImageUrl = createAssetUrl(SHARE_IMAGE.path);

  usePageTitle(title);

  return (
    <Wrapper>
      <title>{documentTitle}</title>
      <meta content={description} name="description" />
      <link href={canonicalUrl} rel="canonical" />
      {noIndex && <meta content="noindex, follow" name="robots" />}
      <meta content={description} property="og:description" />
      <meta content="en_GB" property="og:locale" />
      <meta content={SITE_NAME} property="og:site_name" />
      <meta content={documentTitle} property="og:title" />
      <meta content="website" property="og:type" />
      <meta content={canonicalUrl} property="og:url" />
      <meta content={shareImageUrl} property="og:image" />
      <meta content={`${SITE_NAME} — ${COMPANY.headline}`} property="og:image:alt" />
      <meta content={String(SHARE_IMAGE.height)} property="og:image:height" />
      <meta content="image/png" property="og:image:type" />
      <meta content={String(SHARE_IMAGE.width)} property="og:image:width" />
      <meta content="summary_large_image" name="twitter:card" />
      <meta content={description} name="twitter:description" />
      <meta content={shareImageUrl} name="twitter:image" />
      <meta content={documentTitle} name="twitter:title" />
      <StructuredData data={graph} />

      {isTabletAndUp ? <Header /> : <MobileHeader />}

      <Content>
        <Main>{children}</Main>
        <Footer />
      </Content>
    </Wrapper>
  );
};

export default Page;
