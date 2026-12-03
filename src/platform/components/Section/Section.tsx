import { type FC } from 'react';
import styled from 'styled-components';

// components
import Title from '@/platform/components/Title';

// defaults
import { palette } from '@/platform/defaults';

// types
import type { Props } from './types';

const Heading = styled(Title)`
  &::before {
    background-color: ${palette.brand.green500};
    content: '';
    display: inline-block;
    height: 0.8rem;
    margin: 0 0.6rem 0 0;
    width: 0.8rem;
  }
`;
const Wrapper = styled.section`
  margin: 0 0 3rem;

  &:last-of-type {
    margin-bottom: 0;
  }
`;

const Section: FC<Props> = ({ children, heading, level = 2, size = 3, ...sectionProps }) => (
  <Wrapper {...sectionProps}>
    {heading && (
      <Heading level={level} size={size}>
        {heading}
      </Heading>
    )}
    {children}
  </Wrapper>
);

export default Section;
