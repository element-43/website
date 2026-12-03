import { type FC } from 'react';
import styled from 'styled-components';

// components
import Button from '@/platform/components/Button';
import Page from '@/platform/components/Page';
import Paragraph from '@/platform/components/Paragraph';
import Section from '@/platform/components/Section';
import RouteLink from '@/platform/components/RouteLink';
import Title from '@/platform/components/Title';

// constants
import { COMPANY, PRINCIPLES } from '@/content/constants';

// defaults
import { palette } from '@/platform/defaults';

// enums
import { AppRouteEnum } from '@/platform/enums';

const Detail = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;
const DetailLabel = styled.small`
  color: ${palette.greyScale.darkGrey};
  font-size: 1rem;
  text-transform: uppercase;
`;
const Details = styled.div`
  display: grid;
  gap: 1.2rem;
  grid-template-columns: 1fr;
  margin: 2rem 0 0;
`;
const DetailValue = styled.span`
  font-size: 1.2rem;
`;
const Principle = styled.li`
  font-size: 1.2rem;
  line-height: 1.6rem;
  padding: 0 0 0 1.4rem;
  position: relative;

  &::before {
    color: ${palette.brand.green600};
    content: '//';
    left: 0;
    position: absolute;
  }
`;
const Principles = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  list-style: none;
  margin: 0;
  padding: 0;
`;

const About: FC = () => (
  <Page description={`About ${COMPANY.legalName}.`} pageType="AboutPage" title="About">
    <Title level={1}>About {COMPANY.name}</Title>

    {COMPANY.intro.map((paragraph, index) => (
      <Paragraph key={`about__intro-${index}`}>{paragraph}</Paragraph>
    ))}

    <Section heading="Who we are" level={3}>
      <Paragraph>
        Every engagement is run by the person writing the code. You can read about them on the{' '}
        <RouteLink to={AppRouteEnum.Team}>team</RouteLink> page.
      </Paragraph>
    </Section>

    <Section heading="How we work" level={3}>
      <Principles>
        {PRINCIPLES.map((principle, index) => (
          <Principle key={`about__principle-${index}`}>{principle}</Principle>
        ))}
      </Principles>
    </Section>

    <Section heading="The company" level={3}>
      <Paragraph>
        {COMPANY.legalName}. {COMPANY.registration}, number {COMPANY.registrationNumber}.
      </Paragraph>
      <Details>
        <Detail>
          <DetailLabel>Based in</DetailLabel>
          <DetailValue>{COMPANY.location}</DetailValue>
        </Detail>
        <Detail>
          <DetailLabel>Availability</DetailLabel>
          <DetailValue>{COMPANY.availability}</DetailValue>
        </Detail>
      </Details>
    </Section>

    <Section heading="Still reading?" level={3}>
      <Paragraph>
        If the shape of your problem sounds like something we do, the next step is a short conversation rather than a
        long proposal.
      </Paragraph>
      <Button to={AppRouteEnum.Contact}>Get in touch</Button>
    </Section>
  </Page>
);

export default About;
