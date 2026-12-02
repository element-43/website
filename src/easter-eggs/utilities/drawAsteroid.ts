// constants
import { SHIP_DEFAULTS } from '@/easter-eggs/constants';

// defaults
import { palette } from '@/platform/defaults';

// models
import type Asteroid from '@/easter-eggs/models/Asteroid';

const drawAsteroid = (ctx: CanvasRenderingContext2D, asteroid: Asteroid): void => {
  const firstOffset = asteroid.offsets[0] ?? 1;

  ctx.lineWidth = SHIP_DEFAULTS.size / 30;
  ctx.strokeStyle = palette.ui.slateGrey;

  ctx.beginPath();
  ctx.moveTo(
    asteroid.x + asteroid.radius * firstOffset * Math.cos(asteroid.angle),
    asteroid.y + asteroid.radius * firstOffset * Math.sin(asteroid.angle)
  );

  for (let i = 1; i < asteroid.vertices; i++) {
    const offset = asteroid.offsets[i] ?? 1;

    ctx.lineTo(
      asteroid.x + asteroid.radius * offset * Math.cos(asteroid.angle + (i * Math.PI * 2) / asteroid.vertices),
      asteroid.y + asteroid.radius * offset * Math.sin(asteroid.angle + (i * Math.PI * 2) / asteroid.vertices)
    );
  }

  ctx.closePath();
  ctx.stroke();
};

export default drawAsteroid;
