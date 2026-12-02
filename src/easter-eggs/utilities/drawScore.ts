// constants
import { GAME_DEFAULTS, SHIP_DEFAULTS } from '@/easter-eggs/constants';

// defaults
import { palette } from '@/platform/defaults';

const drawScore = (ctx: CanvasRenderingContext2D, score: number, width: number): void => {
  ctx.fillStyle = palette.greyScale.white;
  ctx.font = `${GAME_DEFAULTS.fontSize}px ${GAME_DEFAULTS.fontType}`;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillText(`Score: ${score.toString()}`, width - SHIP_DEFAULTS.size / 2, SHIP_DEFAULTS.size);
};

export default drawScore;
