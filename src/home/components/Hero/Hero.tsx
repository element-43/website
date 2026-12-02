import { type FC } from 'react';
import styled from 'styled-components';

// components
import Button from '@/platform/components/Button';
import Paragraph from '@/platform/components/Paragraph';
import Title from '@/platform/components/Title';

// constants
import { PROFILE } from '@/content/constants';

// defaults
import { media, palette } from '@/platform/defaults';

// enums
import { AppRouteEnum } from '@/platform/enums';

const Actions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 2rem 0 0;

  ${media.tabletAndUp`
    flex-direction: row;
  `}
`;
const Availability = styled.p`
  align-items: center;
  color: ${palette.brand.purple600};
  display: flex;
  font-size: 1.1rem;
  gap: 0.5rem;
  margin: 0 0 1.5rem;

  &::before {
    background-color: ${palette.brand.green500};
    content: '';
    flex-shrink: 0;
    height: 0.6rem;
    width: 0.6rem;
  }
`;
const Wrapper = styled.div`
  margin: 0 0 3rem;
`;

const Hero: FC = () => (
  <Wrapper>
    <Availability>{PROFILE.availability}</Availability>
    <Title level={1}>{PROFILE.headline}</Title>
    <Paragraph>{PROFILE.tagline}</Paragraph>
    <Paragraph>
      I am {PROFILE.name}, and {PROFILE.company} is the one-engineer consultancy I run from {PROFILE.location}. If you
      have software that needs building, inheriting or rescuing, that is the job.
    </Paragraph>
    <Actions>
      <Button to={AppRouteEnum.Portfolio}>See the work</Button>
      <Button to={AppRouteEnum.Contact} variant="secondary">
        Start a project
      </Button>
    </Actions>
  </Wrapper>
);

export default Hero;
