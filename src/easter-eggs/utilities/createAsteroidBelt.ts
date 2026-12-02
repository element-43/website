// constants
import { ASTEROID_DEFAULTS } from '@/easter-eggs/constants';

// models
import Asteroid from '@/easter-eggs/models/Asteroid';
import type Ship from '@/easter-eggs/models/Ship';

// utilities
import distanceBetweenPoints from './distanceBetweenPoints';

/**
 * Scatters a belt of asteroids across the canvas, keeping them clear of the ship's starting position.
 */
const createAsteroidBelt = (ship: Ship, width: number, height: number, level: number): Asteroid[] => {
  const asteroids: Asteroid[] = [];

  for (let i = 0; i < 3 + level; i++) {
    let x: number;
    let y: number;

    do {
      x = Math.floor(Math.random() * width);
      y = Math.floor(Math.random() * height);
    } while (distanceBetweenPoints(ship.x, ship.y, x, y) < ASTEROID_DEFAULTS.size * 2 + ship.radius);

    asteroids.push(new Asteroid(x, y, Math.ceil(ASTEROID_DEFAULTS.size / 2), level));
  }

  return asteroids;
};

export default createAsteroidBelt;
