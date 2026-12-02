// constants
import { GAME_DEFAULTS, SHIP_DEFAULTS } from '@/easter-eggs/constants';

// defaults
import { palette } from '@/platform/defaults';

const drawHighScore = (ctx: CanvasRenderingContext2D, highScore: number, width: number): void => {
  ctx.fillStyle = palette.greyScale.white;
  ctx.font = `${GAME_DEFAULTS.fontSize * 0.75}px ${GAME_DEFAULTS.fontType}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`Highest: ${highScore}`, width / 2, SHIP_DEFAULTS.size);
};

export default drawHighScore;
