import { type FC } from 'react';

// components
import CardGrid from '@/platform/components/CardGrid';
import Page from '@/platform/components/Page';
import Paragraph from '@/platform/components/Paragraph';
import Section from '@/platform/components/Section';
import Title from '@/platform/components/Title';
import { ProjectCard } from '@/portfolio/components';

// constants
import { PROJECTS } from '@/content/constants';

const Portfolio: FC = () => {
  const featured = PROJECTS.filter(({ featured: isFeatured }) => isFeatured);
  const rest = PROJECTS.filter(({ featured: isFeatured }) => !isFeatured);

  return (
    <Page description="Selected projects built by Element 43 Consulting Limited." title="Portfolio">
      <Title level={1}>Portfolio</Title>
      <Paragraph>
        A sample of things I have built, most of which are open source. The code is linked where it is public — read it
        rather than take my word for it.
      </Paragraph>

      <Section heading="Featured" level={3}>
        <CardGrid>
          {featured.map((project) => (
            <ProjectCard key={`portfolio__featured-${project.id}`} project={project} />
          ))}
        </CardGrid>
      </Section>

      <Section heading="Also built" level={3}>
        <CardGrid>
          {rest.map((project) => (
            <ProjectCard key={`portfolio__project-${project.id}`} project={project} />
          ))}
        </CardGrid>
      </Section>
    </Page>
  );
};

export default Portfolio;
