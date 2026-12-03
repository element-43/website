import { type FC } from 'react';
import styled from 'styled-components';

// defaults
import { media } from '@/platform/defaults';

// types
import type { Props } from './types';

const headingStyles = `
  line-height: 1.1;
  margin: 0 0 1.5rem;
`;
const Heading1 = styled.h1`
  ${headingStyles}
  font-size: 2.6rem;

  ${media.tabletAndUp`
    font-size: 3.2rem;
  `}
`;
const Heading2 = styled.h2`
  ${headingStyles}
  font-size: 2.2rem;

  ${media.tabletAndUp`
    font-size: 2.8rem;
  `}
`;
const Heading3 = styled.h3`
  ${headingStyles}
  font-size: 1.8rem;

  ${media.tabletAndUp`
    font-size: 2rem;
  `}
`;
const Heading4 = styled.h4`
  ${headingStyles}
  font-size: 1.6rem;
  margin: 0 0 0.6rem;
`;
const Heading5 = styled.h5`
  ${headingStyles}
  font-size: 1.4rem;
  margin: 0 0 0.4rem;
`;

const Title: FC<Props> = ({ children, level = 1, size, ...headingProps }) => {
  // `as` keeps the element the outline needs while the styles follow the scale the design asks for.
  const as = `h${level}` as const;

  switch (size ?? level) {
    case 2:
      return (
        <Heading2 as={as} {...headingProps}>
          {children}
        </Heading2>
      );
    case 3:
      return (
        <Heading3 as={as} {...headingProps}>
          {children}
        </Heading3>
      );
    case 4:
      return (
        <Heading4 as={as} {...headingProps}>
          {children}
        </Heading4>
      );
    case 5:
      return (
        <Heading5 as={as} {...headingProps}>
          {children}
        </Heading5>
      );
    default:
      return (
        <Heading1 as={as} {...headingProps}>
          {children}
        </Heading1>
      );
  }
};

export default Title;
