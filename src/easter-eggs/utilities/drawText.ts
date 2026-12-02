// constants
import { GAME_DEFAULTS } from '@/easter-eggs/constants';

const drawText = (
  ctx: CanvasRenderingContext2D,
  text: string,
  textOpacity: number,
  height: number,
  width: number
): void => {
  ctx.fillStyle = `rgba(255, 255, 255, ${textOpacity})`;
  ctx.font = `small-caps ${GAME_DEFAULTS.fontSize}px ${GAME_DEFAULTS.fontType}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, width / 2, height * 0.75);
};

export default drawText;
