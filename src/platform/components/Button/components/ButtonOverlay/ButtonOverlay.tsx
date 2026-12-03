import { type FC } from 'react';
import styled from 'styled-components';

// defaults
import { palette } from '@/platform/defaults';

// types
import type { Props } from './types';

// utilities
import { resolveVariantColors } from '@/platform/components/Button/utilities';

const SQUARE_COUNT = 5;

const Square = styled.span<{ $variant: Props['variant'] }>`
  background-color: ${({ $variant }) => resolveVariantColors($variant).dark};
  content: '';
  display: block;
  height: 10px;
  left: -15px;
  position: relative;
  width: 0;

  &::after {
    background-color: ${palette.greyScale.white};
    content: '';
    display: block;
    height: 10px;
    position: absolute;
    right: -10px;
    width: 10px;
  }

  &:nth-child(odd)::after {
    background-color: ${({ $variant }) => resolveVariantColors($variant).dark};
  }

  &:first-child {
    left: -75px;
    transition: all 0.3s steps(8);
  }

  &:nth-child(2) {
    left: -45px;
    transition: all 0.325s steps(8);
  }

  &:nth-child(3) {
    left: -55px;
    transition: all 0.35s steps(8);
  }

  &:nth-child(4) {
    transition: all 0.4s steps(8);
  }

  &:nth-child(5) {
    left: -25px;
    transition: all 0.375s steps(8);
  }
`;
const Wrapper = styled.span`
  bottom: 0;
  left: 0;
  overflow: hidden;
  position: absolute;
  right: 0;
  top: 0;
  z-index: -1;
`;

/**
 * The marching squares that fill a button on hover. Kept as a sub-component so the hover rules on the button
 * itself only have to target one class name.
 */
const ButtonOverlay: FC<Props> = ({ className, variant }) => (
  <Wrapper className={className}>
    {Array.from({ length: SQUARE_COUNT }, (_, index) => (
      <Square $variant={variant} key={`button-overlay__square-${index}`} />
    ))}
  </Wrapper>
);

export default ButtonOverlay;
