import { css, type RuleSet } from 'styled-components';

// defaults
import { palette, typography } from '@/platform/defaults';

// types
import type { Variant } from '@/platform/components/Button/types';

// utilities
import createDashAnimation from './createDashAnimation';
import resolveVariantColors from './resolveVariantColors';

/**
 * The base styles every button shape shares, plus the hover choreography for the overlay squares.
 * @param {Variant} variant - the button variant.
 * @param {string} overlayClassName - the generated class name of the button's overlay.
 * @returns {RuleSet} the rules to interpolate into a styled component.
 */
const createButtonStyles = (variant: Variant, overlayClassName: string): RuleSet => {
  const { base, dark } = resolveVariantColors(variant);
  const dashAnimation = createDashAnimation(dark);

  return css`
    align-items: center;
    background-color: ${base};
    border: none;
    color: ${palette.greyScale.white};
    cursor: pointer;
    display: inline-flex;
    flex-direction: row;
    font-family: ${typography.primaryFontFamily};
    font-size: 1rem;
    gap: 0.4rem;
    justify-content: center;
    min-width: 6rem;
    padding: 1rem 2rem;
    position: relative;
    text-transform: uppercase;
    z-index: 1;

    &::after {
      background: ${dark};
      bottom: 0;
      content: '';
      height: 0.35rem;
      left: 0;
      position: absolute;
      right: 0;
      z-index: -2;
    }

    &:hover {
      color: ${palette.greyScale.white};

      .${overlayClassName} {
        span {
          &:first-child {
            transition: all 0.4s steps(8);
            width: calc(100% + 76px);

            &::after {
              animation: ${dashAnimation} 0.3s 0s 1 forwards;
            }
          }

          &:nth-child(2) {
            transition: all 0.375s steps(8);
            width: calc(100% + 46px);

            &::after {
              animation: ${dashAnimation} 0.3s 0.06s 1 reverse backwards;
            }
          }

          &:nth-child(3) {
            transition: all 0.35s steps(8);
            width: calc(100% + 56px);

            &::after {
              animation: ${dashAnimation} 0.3s 0.05s 1 forwards;
            }
          }

          &:nth-child(4) {
            transition: all 0.3s steps(8);
            width: calc(100% + 16px);

            &::after {
              animation: ${dashAnimation} 0.3s 0s 1 reverse backwards;
            }
          }

          &:nth-child(5) {
            transition: all 0.325s steps(8);
            width: calc(100% + 26px);

            &::after {
              animation: ${dashAnimation} 0.3s 0.07s 1 forwards;
            }
          }
        }
      }
    }
  `;
};

export default createButtonStyles;
