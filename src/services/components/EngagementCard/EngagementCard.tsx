import { type FC } from 'react';
import styled from 'styled-components';

// components
import Card from '@/platform/components/Card';
import Paragraph from '@/platform/components/Paragraph';
import Pill from '@/platform/components/Pill';
import Title from '@/platform/components/Title';

// defaults
import { palette } from '@/platform/defaults';

// types
import type { Props } from './types';

const BestFor = styled.small`
  color: ${palette.greyScale.darkGrey};
  font-size: 1rem;
  line-height: 1.3rem;
`;
const Description = styled(Paragraph)`
  flex: 1;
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

const EngagementCard: FC<Props> = ({ engagement: { bestFor, description, duration, title } }) => (
  <Card>
    <Header>
      <Heading level={3} size={4}>
        {title}
      </Heading>
      <Pill>{duration}</Pill>
    </Header>
    <Description>{description}</Description>
    <BestFor>Best for: {bestFor}</BestFor>
  </Card>
);

export default EngagementCard;
