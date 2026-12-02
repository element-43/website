import styled from 'styled-components';

// defaults
import { palette } from '@/platform/defaults';

// types
import type { Props } from './types';

const Svg = styled.svg<Props>`
  display: block;
  height: ${({ size }) => size ?? '1rem'};
  width: auto;

  path {
    fill: ${({ color }) => color ?? palette.greyScale.black};
    ${({ hoverColor }) => hoverColor && `transition: fill 300ms ease-in-out;`}
  }

  ${({ hoverColor }) =>
    hoverColor &&
    `
    &:hover path {
      fill: ${hoverColor};
    }
  `}
`;

export default Svg;
