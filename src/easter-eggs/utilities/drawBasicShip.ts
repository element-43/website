// constants
import { ASTEROID_DEFAULTS } from '@/easter-eggs/constants';

// defaults
import { palette } from '@/platform/defaults';

// types
import type { Entity } from '@/easter-eggs/types';

const drawBasicShip = (ctx: CanvasRenderingContext2D, entity: Entity, colour?: string): void => {
  ctx.lineWidth = ASTEROID_DEFAULTS.size / 40;
  ctx.strokeStyle = colour ?? palette.greyScale.white;

  ctx.beginPath();
  // nose
  ctx.moveTo(
    entity.x + (4 / 3) * entity.radius * Math.cos(entity.angle),
    entity.y - (4 / 3) * entity.radius * Math.sin(entity.angle)
  );
  // rear left
  ctx.lineTo(
    entity.x - entity.radius * ((2 / 3) * Math.cos(entity.angle) + Math.sin(entity.angle)),
    entity.y + entity.radius * ((2 / 3) * Math.sin(entity.angle) - Math.cos(entity.angle))
  );
  // rear right
  ctx.lineTo(
    entity.x - entity.radius * ((2 / 3) * Math.cos(entity.angle) - Math.sin(entity.angle)),
    entity.y + entity.radius * ((2 / 3) * Math.sin(entity.angle) + Math.cos(entity.angle))
  );
  ctx.closePath();
  ctx.stroke();
};

export default drawBasicShip;
