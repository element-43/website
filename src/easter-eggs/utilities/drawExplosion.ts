// defaults
import { palette } from '@/platform/defaults';

// models
import type Explosion from '@/easter-eggs/models/Explosion';

const drawExplosion = (ctx: CanvasRenderingContext2D, explosion: Explosion): void => {
  ctx.fillStyle = palette.greyScale.white;

  for (const particle of explosion.particles) {
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.radius, Math.PI * 2, 0, false);
    ctx.closePath();
    ctx.fill();

    particle.x += particle.xv;
    particle.y += particle.yv;
    particle.radius -= 0.1;
  }

  // Shed the particles that have shrunk away.
  explosion.particles = explosion.particles.filter(({ radius }) => radius > 0);
};

export default drawExplosion;
