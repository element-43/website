import { type FC } from 'react';
import styled from 'styled-components';

// components
import Card from '@/platform/components/Card';
import { ExternalLinkIcon } from '@/platform/components/icons';
import Paragraph from '@/platform/components/Paragraph';
import Pill from '@/platform/components/Pill';
import Title from '@/platform/components/Title';

// defaults
import { palette } from '@/platform/defaults';

// types
import type { Props } from './types';

const Description = styled(Paragraph)`
  flex: 1;
  font-size: 1.2rem;
  line-height: 1.5rem;
  margin: 0 0 1rem;
  max-width: none;
`;
const Header = styled.div`
  align-items: baseline;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
  margin: 0 0 0.6rem;
`;
const Heading = styled(Title)`
  margin: 0;
`;
const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin: 1rem 0 0;
`;
const ProjectLinkAnchor = styled.a`
  align-items: center;
  display: inline-flex;
  font-size: 1.1rem;
  gap: 0.3rem;
`;
const Stack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;
const Year = styled.small`
  color: ${palette.greyScale.darkGrey};
  font-size: 1rem;
  white-space: nowrap;
`;

const ProjectCard: FC<Props> = ({ project: { description, links, stack, title, year } }) => (
  <Card>
    <Header>
      <Heading level={4}>{title}</Heading>
      <Year>{year}</Year>
    </Header>
    <Description>{description}</Description>
    <Stack>
      {stack.map((item, index) => (
        <Pill key={`project-card__stack-${index}`}>{item}</Pill>
      ))}
    </Stack>
    {links.length > 0 && (
      <Links>
        {links.map(({ label, url }, index) => (
          <ProjectLinkAnchor href={url} key={`project-card__link-${index}`} rel="noopener noreferrer" target="_blank">
            {label}
            <ExternalLinkIcon color={palette.brand.purple500} size="0.9rem" />
          </ProjectLinkAnchor>
        ))}
      </Links>
    )}
  </Card>
);

export default ProjectCard;
