// constants
import { GAME_DEFAULTS, SHIP_DEFAULTS } from '@/easter-eggs/constants';

// types
import type { Entity, Laser, Thrust } from '@/easter-eggs/types';

const LASER_SPEED = 500; // pixels per second
const MAX_LASERS = 10;

class Ship implements Entity {
  public angle: number;
  public blinkNum: number;
  public blinkTime: number;
  public canShoot: boolean;
  public dead: boolean;
  public explodeTime: number;
  public lasers: Laser[];
  public radius: number;
  public rotation: number;
  public thrust: Thrust;
  public thrusting: boolean;
  public x: number;
  public y: number;

  constructor(x: number, y: number) {
    this.angle = (90 / 180) * Math.PI; // in radians
    this.blinkNum = Math.ceil(3 / SHIP_DEFAULTS.blinkDuration);
    this.blinkTime = Math.ceil(SHIP_DEFAULTS.blinkDuration * GAME_DEFAULTS.fps);
    this.canShoot = true;
    this.dead = false;
    this.explodeTime = 0;
    this.lasers = [];
    this.radius = SHIP_DEFAULTS.size / 2;
    this.rotation = 0;
    this.thrust = { x: 0, y: 0 };
    this.thrusting = false;
    this.x = x;
    this.y = y;
  }

  public shootLaser(): void {
    if (this.canShoot && this.lasers.length < MAX_LASERS) {
      this.lasers.push({
        dist: 0,
        explodeTime: 0,
        x: this.x + (4 / 3) * this.radius * Math.cos(this.angle),
        xv: (LASER_SPEED * Math.cos(this.angle)) / GAME_DEFAULTS.fps,
        y: this.y - (4 / 3) * this.radius * Math.sin(this.angle),
        yv: (-LASER_SPEED * Math.sin(this.angle)) / GAME_DEFAULTS.fps,
      });
    }

    // prevent further shooting until the key is released
    this.canShoot = false;
  }
}

export default Ship;
