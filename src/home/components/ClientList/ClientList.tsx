import { type FC } from 'react';
import styled from 'styled-components';

// components
import { ExternalLinkIcon } from '@/platform/components/icons';

// defaults
import { media, palette } from '@/platform/defaults';

// types
import type { Props } from './types';

const Entry = styled.li`
  border-left: 0.2rem solid ${palette.brand.purple500};
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  padding: 0 0 0 0.8rem;
`;
const Name = styled.span`
  align-items: center;
  display: inline-flex;
  font-size: 1.3rem;
  gap: 0.3rem;
  line-height: 1.6rem;
`;
const NameLink = styled.a`
  align-items: center;
  display: inline-flex;
  font-size: 1.3rem;
  gap: 0.3rem;
  line-height: 1.6rem;
`;
const Sector = styled.small`
  color: ${palette.greyScale.darkGrey};
  font-size: 1rem;
  text-transform: uppercase;
`;
const Summary = styled.span`
  font-size: 1.1rem;
  line-height: 1.4rem;
`;
const Wrapper = styled.ul`
  display: grid;
  gap: 1.2rem;
  grid-template-columns: 1fr;
  list-style: none;
  margin: 0;
  padding: 0;

  ${media.tabletAndUp`
    grid-template-columns: repeat(2, minmax(0, 1fr));
  `}
`;

/**
 * The people we have built for. A client under NDA is listed by sector rather than by name, so the list can
 * stay honest without anyone having to ask permission twice.
 */
const ClientList: FC<Props> = ({ clients }) => (
  <Wrapper>
    {clients.map(({ anonymous, id, name, sector, summary, url }) => (
      <Entry key={`client-list__client-${id}`}>
        <Sector>{sector}</Sector>
        {anonymous ? (
          <Name>Under NDA</Name>
        ) : url ? (
          <NameLink href={url} rel="noopener noreferrer" target="_blank">
            {name}
            <ExternalLinkIcon color={palette.brand.purple500} size="0.9rem" />
          </NameLink>
        ) : (
          <Name>{name}</Name>
        )}
        <Summary>{summary}</Summary>
      </Entry>
    ))}
  </Wrapper>
);

export default ClientList;
