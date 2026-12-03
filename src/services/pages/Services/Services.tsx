import { type FC } from 'react';

// components
import Button from '@/platform/components/Button';
import CardGrid from '@/platform/components/CardGrid';
import Page from '@/platform/components/Page';
import Paragraph from '@/platform/components/Paragraph';
import Section from '@/platform/components/Section';
import Title from '@/platform/components/Title';
import { EngagementCard, ServiceCard } from '@/services/components';

// constants
import { COMPANY, ENGAGEMENTS, SERVICES } from '@/content/constants';

// enums
import { AppRouteEnum } from '@/platform/enums';

// utilities
import { createServiceSchema } from '@/services/utilities';

const Services: FC = () => (
  <Page
    description={`What ${COMPANY.name} does, and how an engagement works.`}
    structuredData={SERVICES.map(createServiceSchema)}
    title="Services"
  >
    <Title level={1}>What we do</Title>
    <Paragraph>
      Six things, broadly. Most engagements are one of them; a few are two stitched together. If what you need is not on
      this list, it is still worth asking — the answer is either yes or an honest no.
    </Paragraph>

    <Section heading="Services" level={3}>
      <CardGrid>
        {SERVICES.map((service) => (
          <ServiceCard key={`services__service-${service.id}`} service={service} />
        ))}
      </CardGrid>
    </Section>

    <Section heading="Ways to work together" level={3}>
      <Paragraph>
        Three shapes, depending on how well defined the work is. All of them end with you owning the code, the pipeline
        and the knowledge.
      </Paragraph>
      <CardGrid>
        {ENGAGEMENTS.map((engagement) => (
          <EngagementCard engagement={engagement} key={`services__engagement-${engagement.id}`} />
        ))}
      </CardGrid>
    </Section>

    <Section heading="Sound like what you need?" level={3}>
      <Paragraph>{COMPANY.availability}. The next step is a short conversation rather than a long proposal.</Paragraph>
      <Button to={AppRouteEnum.Contact}>Start a project</Button>
    </Section>
  </Page>
);

export default Services;
