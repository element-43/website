import { type FC } from 'react';
import styled from 'styled-components';

// components
import Card from '@/platform/components/Card';
import { ExternalLinkIcon } from '@/platform/icons';
import Paragraph from '@/platform/components/Paragraph';
import Title from '@/platform/components/Title';

// defaults
import { media, palette } from '@/platform/defaults';

// types
import type { Props } from './types';

const Body = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
`;
const DeliveredLabel = styled.small`
  color: ${palette.greyScale.darkGrey};
  display: block;
  font-size: 1rem;
  margin: 0.8rem 0 0.2rem;
  text-transform: uppercase;
`;
const Description = styled(Paragraph)`
  font-size: 1.2rem;
  line-height: 1.5rem;
  margin: 0;
  max-width: none;
`;
const Heading = styled(Title)`
  margin: 0 0 0.4rem;
`;
const Logo = styled.img`
  display: block;
  max-height: 2.6rem;
  max-width: 100%;
  object-fit: contain;
  object-position: left center;
  width: auto;
`;
const LogoFrame = styled.div<{ $dark: boolean }>`
  align-items: center;
  display: flex;
  flex-shrink: 0;

  /* A mark drawn for a dark header gets the background it was designed for, rather than being recoloured. */
  ${({ $dark }) =>
    $dark
      ? `
    background-color: ${palette.greyScale.black};
    justify-content: center;
    padding: 0.6rem 0.8rem;
  `
      : `
    border-bottom: 0.15rem solid ${palette.greyScale.lightGrey};
    padding: 0 0 1rem;
  `}

  ${media.tabletAndUp`
    width: 11rem;
  `}

  ${({ $dark }) =>
    !$dark &&
    media.tabletAndUp`
      border-bottom: 0;
      border-right: 0.15rem solid ${palette.greyScale.lightGrey};
      padding: 0.2rem 1.4rem 0.2rem 0;
    `}
`;
const Row = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;

  ${media.tabletAndUp`
    align-items: flex-start;
    flex-direction: row;
    gap: 1.4rem;
  `}
`;
const Sector = styled.small`
  color: ${palette.greyScale.darkGrey};
  display: block;
  font-size: 1rem;
  margin: 0 0 0.2rem;
  text-transform: uppercase;
`;
const Visit = styled.a`
  align-items: center;
  align-self: flex-start;
  display: inline-flex;
  font-size: 1.1rem;
  gap: 0.3rem;
  margin: 1rem 0 0;
`;

/**
 * One client, as a full-width row: who they are on the left, what we built on the right. A client under NDA
 * keeps its sector and the work, and loses everything that would identify it.
 */
const ClientCard: FC<Props> = ({
  client: { anonymous, delivered, description, logo, logoBackground, name, sector, url },
}) => (
  <Card as="li">
    <Row>
      {!anonymous && logo && (
        <LogoFrame $dark={logoBackground === 'dark'}>
          {/* Decorative: the name is already the heading beside it, so announcing it twice helps nobody. */}
          <Logo alt="" loading="lazy" src={`${import.meta.env.BASE_URL}${logo}`} />
        </LogoFrame>
      )}

      <Body>
        <Sector>{sector}</Sector>
        <Heading level={2} size={4}>
          {anonymous ? 'Under NDA' : name}
        </Heading>

        {!anonymous && description && <Description>{description}</Description>}

        <DeliveredLabel>What we built</DeliveredLabel>
        <Description>{delivered}</Description>

        {!anonymous && url && (
          <Visit href={url} rel="noopener noreferrer" target="_blank">
            Visit site
            <ExternalLinkIcon color={palette.brand.purple500} size="0.9rem" />
          </Visit>
        )}
      </Body>
    </Row>
  </Card>
);

export default ClientCard;
