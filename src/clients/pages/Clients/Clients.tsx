import { type FC } from 'react';
import styled from 'styled-components';

// components
import Page from '@/platform/components/Page';
import Paragraph from '@/platform/components/Paragraph';
import Section from '@/platform/components/Section';
import Title from '@/platform/components/Title';
import { ClientCard } from '@/clients/components';

// constants
import { CLIENTS, COMPANY } from '@/content/constants';

const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  list-style: none;
  margin: 0;
  padding: 0;
`;

const Clients: FC = () => (
  <Page description={`The people ${COMPANY.legalName} has built for.`} pageType="CollectionPage" title="Clients">
    <Title level={1}>Clients</Title>
    <Paragraph>Who we have built for, and what we built.</Paragraph>

    <Section>
      <List>
        {CLIENTS.map((client) => (
          <ClientCard client={client} key={`clients__client-${client.id}`} />
        ))}
      </List>
    </Section>
  </Page>
);

export default Clients;
