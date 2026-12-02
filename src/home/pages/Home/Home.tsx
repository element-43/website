import { type FC } from 'react';
import styled from 'styled-components';

// components
import Button from '@/platform/components/Button';
import CardGrid from '@/platform/components/CardGrid';
import Page from '@/platform/components/Page';
import Paragraph from '@/platform/components/Paragraph';
import Pill from '@/platform/components/Pill';
import RouteLink from '@/platform/components/RouteLink';
import Section from '@/platform/components/Section';
import { Hero, ServiceCard } from '@/home/components';

// constants
import { SITE_NAME } from '@/platform/constants';
import { PROFILE, PROJECTS, SERVICES, SKILL_GROUPS } from '@/content/constants';

// enums
import { AppRouteEnum } from '@/platform/enums';

const FeaturedList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  list-style: none;
  margin: 0 0 1.5rem;
  padding: 0;
`;
const FeaturedItem = styled.li`
  font-size: 1.2rem;
  line-height: 1.5rem;
`;
const Stack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin: 0 0 1.5rem;
`;

const Home: FC = () => {
  const featured = PROJECTS.filter(({ featured: isFeatured }) => isFeatured).slice(0, 3);
  const stack = SKILL_GROUPS.flatMap(({ items }) => items).slice(0, 12);

  return (
    <Page description={PROFILE.tagline} title={SITE_NAME}>
      <Hero />

      <Section heading="What I do" level={3}>
        <CardGrid>
          {SERVICES.map((service) => (
            <ServiceCard key={`home__service-${service.id}`} service={service} />
          ))}
        </CardGrid>
      </Section>

      <Section heading="Recent work" level={3}>
        <FeaturedList>
          {featured.map(({ id, summary, title, year }) => (
            <FeaturedItem key={`home__featured-${id}`}>
              <strong>{title}</strong> ({year}) — {summary}
            </FeaturedItem>
          ))}
        </FeaturedList>
        <Button to={AppRouteEnum.Portfolio} variant="secondary">
          All projects
        </Button>
      </Section>

      <Section heading="The toolbox" level={3}>
        <Paragraph>
          Boring where boring works, new where new earns it. The full list lives on the{' '}
          <RouteLink to={AppRouteEnum.About}>about</RouteLink> page.
        </Paragraph>
        <Stack>
          {stack.map((item, index) => (
            <Pill key={`home__stack-${index}`}>{item}</Pill>
          ))}
        </Stack>
      </Section>
    </Page>
  );
};

export default Home;
