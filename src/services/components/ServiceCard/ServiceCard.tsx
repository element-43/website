import { type FC } from 'react';
import styled from 'styled-components';

// components
import Card from '@/platform/components/Card';
import Paragraph from '@/platform/components/Paragraph';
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
const Outcome = styled.li`
  color: ${palette.greyScale.black};
  font-size: 1.1rem;
  line-height: 1.5rem;
  padding: 0 0 0 1.2rem;
  position: relative;

  &::before {
    background-color: ${palette.brand.purple500};
    content: '';
    height: 0.4rem;
    left: 0;
    position: absolute;
    top: 0.55rem;
    width: 0.4rem;
  }
`;
const Outcomes = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  list-style: none;
  margin: 0;
  padding: 0;
`;

const ServiceCard: FC<Props> = ({ service: { description, outcomes, title } }) => (
  <Card>
    <Title level={3} size={4}>
      {title}
    </Title>
    <Description>{description}</Description>
    <Outcomes>
      {outcomes.map((outcome, index) => (
        <Outcome key={`service-card__outcome-${index}`}>{outcome}</Outcome>
      ))}
    </Outcomes>
  </Card>
);

export default ServiceCard;
