import { type FC } from 'react';
import styled from 'styled-components';

// components
import Button from '@/platform/components/Button';
import CardGrid from '@/platform/components/CardGrid';
import Page from '@/platform/components/Page';
import Paragraph from '@/platform/components/Paragraph';
import Section from '@/platform/components/Section';
import Title from '@/platform/components/Title';
import { EngagementCard, SkillList } from '@/about/components';

// constants
import { ENGAGEMENTS, PRINCIPLES, PROFILE, SKILL_GROUPS } from '@/content/constants';

// defaults
import { palette } from '@/platform/defaults';

// enums
import { AppRouteEnum } from '@/platform/enums';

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
  <Page description={`About ${PROFILE.name} and ${PROFILE.company}.`} title="About">
    <Title level={1}>About</Title>

    {PROFILE.intro.map((paragraph, index) => (
      <Paragraph key={`about__intro-${index}`}>{paragraph}</Paragraph>
    ))}

    <Section heading="How I work" level={3}>
      <Principles>
        {PRINCIPLES.map((principle, index) => (
          <Principle key={`about__principle-${index}`}>{principle}</Principle>
        ))}
      </Principles>
    </Section>

    <Section heading="Ways to work together" level={3}>
      <CardGrid>
        {ENGAGEMENTS.map((engagement) => (
          <EngagementCard engagement={engagement} key={`about__engagement-${engagement.id}`} />
        ))}
      </CardGrid>
    </Section>

    <Section heading="The toolbox" level={3}>
      <SkillList groups={SKILL_GROUPS} />
    </Section>

    <Section heading="Still reading?" level={3}>
      <Paragraph>
        {PROFILE.availability}. If the shape of your problem sounds like one of the above, the next step is a short
        conversation rather than a long proposal.
      </Paragraph>
      <Button to={AppRouteEnum.Contact}>Get in touch</Button>
    </Section>
  </Page>
);

export default About;
