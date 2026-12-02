// constants
import { GAME_DEFAULTS } from '@/easter-eggs/constants';

// types
import type { Entity } from '@/easter-eggs/types';

const JAGGEDNESS = 0.4; // 0 = none, 1 = lots
const SPEED = 30;
const VERTICES = 10; // average number of vertices on each asteroid

class Asteroid implements Entity {
  public angle: number;
  public offsets: number[];
  public radius: number;
  public vertices: number;
  public x: number;
  public xv: number;
  public y: number;
  public yv: number;

  constructor(x: number, y: number, radius: number, level: number) {
    const multiplier = 1 + 0.1 * level;

    this.angle = Math.random() * Math.PI * 2; // in radians
    this.offsets = [];
    this.radius = radius;
    this.vertices = Math.floor(Math.random() * (VERTICES + 1) + VERTICES / 2);
    this.x = x;
    this.xv = ((Math.random() * SPEED * multiplier) / GAME_DEFAULTS.fps) * (Math.random() < 0.5 ? 1 : -1);
    this.y = y;
    this.yv = ((Math.random() * SPEED * multiplier) / GAME_DEFAULTS.fps) * (Math.random() < 0.5 ? 1 : -1);

    for (let i = 0; i < this.vertices; i++) {
      this.offsets.push(Math.random() * JAGGEDNESS * 2 + 1 - JAGGEDNESS);
    }
  }
}

export default Asteroid;
