import { css, type RuleSet } from 'styled-components';

// defaults
import breakpoints from './breakpoints';

const media = {
  desktopAndUp: (...args: Parameters<typeof css>): RuleSet => css`
    @media (min-width: ${breakpoints.desktop}px) {
      ${css(...args)};
    }
  `,
  mobileOnly: (...args: Parameters<typeof css>): RuleSet => css`
    @media (max-width: ${breakpoints.tablet}px) {
      ${css(...args)};
    }
  `,
  tabletAndUp: (...args: Parameters<typeof css>): RuleSet => css`
    @media (min-width: ${breakpoints.tablet + 1}px) {
      ${css(...args)};
    }
  `,
};

export default media;
