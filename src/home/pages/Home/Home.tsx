import { type FC } from 'react';
import styled from 'styled-components';

// components
import Button from '@/platform/components/Button';
import Page from '@/platform/components/Page';
import Paragraph from '@/platform/components/Paragraph';
import RouteLink from '@/platform/components/RouteLink';
import Section from '@/platform/components/Section';
import { Hero } from '@/home/components';

// constants
import { SITE_NAME } from '@/platform/constants';
import { CLIENTS, COMPANY, SERVICES } from '@/content/constants';

// defaults
import { palette } from '@/platform/defaults';

// enums
import { AppRouteEnum } from '@/platform/enums';

const ServiceItem = styled.li`
  font-size: 1.2rem;
  line-height: 1.6rem;
  padding: 0 0 0 1.4rem;
  position: relative;

  &::before {
    color: ${palette.brand.green600};
    content: '>';
    left: 0;
    position: absolute;
  }
`;
const Services = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  list-style: none;
  margin: 0 0 1.5rem;
  padding: 0;
`;

// Lower-cased, because they read as a list mid-sentence rather than as headings.
const SECTORS = [...new Set(CLIENTS.map(({ sector }) => sector.toLowerCase()))].sort();

const Home: FC = () => (
  <Page description={COMPANY.tagline} title={SITE_NAME}>
    <Hero />

    <Section heading="What we do" level={3}>
      <Services>
        {SERVICES.map(({ id, summary, title }) => (
          <ServiceItem key={`home__service-${id}`}>
            <strong>{title}</strong> — {summary}
          </ServiceItem>
        ))}
      </Services>
      <Button to={AppRouteEnum.Services} variant="secondary">
        More detail
      </Button>
    </Section>

    {CLIENTS.length > 0 && (
      <Section heading="Who we have built for" level={3}>
        <Paragraph>
          We have built for teams in {new Intl.ListFormat('en-GB').format(SECTORS)}. The detail, and the names we are
          allowed to print, are on the <RouteLink to={AppRouteEnum.Clients}>clients</RouteLink> page.
        </Paragraph>
        <Button to={AppRouteEnum.Clients} variant="secondary">
          See the clients
        </Button>
      </Section>
    )}

    <Section heading="Who we are" level={3}>
      <Paragraph>
        {COMPANY.legalName} is deliberately small — the person who scopes your work is the person who writes it. Meet
        the team, such as it is, on the <RouteLink to={AppRouteEnum.Team}>team</RouteLink> page.
      </Paragraph>
    </Section>
  </Page>
);

export default Home;
