// defaults
import { palette } from '@/platform/defaults';

const drawSpace = (ctx: CanvasRenderingContext2D, height: number, width: number): void => {
  ctx.fillStyle = palette.greyScale.black;
  ctx.fillRect(0, 0, width, height);
};

export default drawSpace;
