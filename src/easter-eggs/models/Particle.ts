// types
import type { Entity } from '@/easter-eggs/types';

const MAX_SIZE = 3;
const MAX_SPEED = 6;
const MIN_SIZE = 1;
const MIN_SPEED = 3;

/**
 * Returns a random velocity, positive or negative.
 */
const randomVertice = (): number =>
  (Math.floor(Math.random() * MAX_SPEED) - MIN_SPEED) * (Math.floor(Math.random() * 2) === 1 ? 1 : -1);

class Particle implements Entity {
  public angle: number;
  public radius: number;
  public x: number;
  public xv: number;
  public y: number;
  public yv: number;

  constructor(x: number, y: number) {
    this.angle = 0;
    this.radius = Math.floor(Math.random() * MAX_SIZE) + MIN_SIZE;
    this.x = x;
    this.xv = randomVertice();
    this.y = y;
    this.yv = randomVertice();
  }
}

export default Particle;
