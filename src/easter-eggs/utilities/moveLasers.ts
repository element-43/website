// types
import type { Laser } from '@/easter-eggs/types';

const moveLasers = (lasers: Laser[], height: number, width: number): void => {
  for (let i = lasers.length - 1; i >= 0; i--) {
    const laser = lasers[i];

    if (!laser) {
      continue;
    }

    // the laser has run out of range
    if (laser.dist > 0.6 * width) {
      lasers.splice(i, 1);

      continue;
    }

    if (laser.explodeTime > 0) {
      laser.explodeTime--;

      if (laser.explodeTime === 0) {
        lasers.splice(i, 1);

        continue;
      }
    } else {
      laser.x += laser.xv;
      laser.y += laser.yv;
      laser.dist += Math.sqrt(Math.pow(laser.xv, 2) + Math.pow(laser.yv, 2));
    }

    // wrap around the edges of the canvas
    if (laser.x < 0) {
      laser.x = width;
    }

    if (laser.x > width) {
      laser.x = 0;
    }

    if (laser.y < 0) {
      laser.y = height;
    }

    if (laser.y > height) {
      laser.y = 0;
    }
  }
};

export default moveLasers;
