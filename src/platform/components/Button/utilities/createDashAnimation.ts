import { keyframes, type Keyframes } from 'styled-components';

// defaults
import { palette } from '@/platform/defaults';

/**
 * Builds the flickering dash animation that runs along the squares of a button overlay.
 * @param {string} color - the colour to flicker to.
 * @returns {Keyframes} the keyframes.
 */
const createDashAnimation = (color: string): Keyframes => keyframes`
  0%,
  24% { background-color: ${palette.greyScale.white}; }

  25%,
  49% { background-color: ${color}; }

  50%,
  74% { background-color: ${palette.greyScale.white}; }

  75%,
  100% { background-color: ${color}; }
`;

export default createDashAnimation;
