import { keyframes, type Keyframes } from 'styled-components';

// defaults
import { palette } from '@/platform/defaults';

/**
 * A cell lands white and turns over to its colour one beat later, so the growing edge of the fill carries a
 * white fringe — the same white tip the buttons run along their marching squares.
 * @param {string} color - the colour the cell settles on.
 * @returns {Keyframes} the keyframes.
 */
const createTakeOverAnimation = (color: string): Keyframes => keyframes`
  0%,
  49% {
    fill: ${palette.greyScale.white};
    opacity: 1;
  }

  50%,
  100% {
    fill: ${color};
    opacity: 1;
  }
`;

export default createTakeOverAnimation;
