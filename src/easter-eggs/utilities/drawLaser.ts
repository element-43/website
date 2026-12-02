// constants
import { SHIP_DEFAULTS } from '@/easter-eggs/constants';

// defaults
import { palette } from '@/platform/defaults';

// types
import type { Laser } from '@/easter-eggs/types';

const drawLaser = (ctx: CanvasRenderingContext2D, laser: Laser): void => {
  ctx.fillStyle = palette.greyScale.white;

  ctx.beginPath();
  ctx.arc(laser.x, laser.y, SHIP_DEFAULTS.size / 15, 0, Math.PI * 2, false);
  ctx.fill();
};

export default drawLaser;
