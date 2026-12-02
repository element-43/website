// constants
import { ASTEROID_DEFAULTS, GAME_DEFAULTS, SHIP_DEFAULTS } from '@/easter-eggs/constants';

// defaults
import { palette } from '@/platform/defaults';

// models
import Asteroid from './Asteroid';
import Explosion from './Explosion';
import Ship from './Ship';

// types
import type { GameOptions, GameSnapshot } from '@/easter-eggs/types';

// utilities
import {
  createAsteroidBelt,
  distanceBetweenPoints,
  drawAsteroid,
  drawBasicShip,
  drawExplosion,
  drawHighScore,
  drawLaser,
  drawScore,
  drawShip,
  drawSpace,
  drawText,
  moveAsteroids,
  moveLasers,
} from '@/easter-eggs/utilities';

/**
 * The Asteroids game loop. `update()` is called once per frame by the component that owns the canvas; the game
 * itself owns no timers, so it can be torn down simply by dropping the reference.
 */
class Game {
  private asteroids: Asteroid[];
  private readonly element: HTMLCanvasElement;
  private explosions: Explosion[];
  private readonly height: number;
  private highScore: number;
  private level: number;
  private lives: number;
  private readonly onSnapshot: ((snapshot: GameSnapshot) => void) | undefined;
  private score: number;
  private ship: Ship;
  private text: string;
  private textOpacity: number;
  private readonly width: number;

  constructor({ element, height, highScore, onSnapshot, width }: GameOptions) {
    this.asteroids = [];
    this.element = element;
    this.explosions = [];
    this.height = height;
    this.highScore = highScore;
    this.level = 0;
    this.lives = GAME_DEFAULTS.lives;
    this.onSnapshot = onSnapshot;
    this.score = 0;
    this.ship = new Ship(width / 2, height / 2);
    this.text = 'Ready';
    this.textOpacity = 1.0;
    this.width = width;

    this.newLevel();
    this.emitSnapshot();
  }

  private emitSnapshot(): void {
    this.onSnapshot?.({
      highScore: this.highScore,
      level: this.level + 1,
      lives: this.lives,
      score: this.score,
    });
  }

  private destroyAsteroid(index: number): void {
    const asteroid = this.asteroids[index];

    if (!asteroid) {
      return;
    }

    switch (asteroid.radius) {
      case Math.ceil(ASTEROID_DEFAULTS.size / 2):
        // A large asteroid breaks into two mediums.
        this.asteroids.push(
          new Asteroid(asteroid.x, asteroid.y, Math.ceil(ASTEROID_DEFAULTS.size / 4), this.level),
          new Asteroid(asteroid.x, asteroid.y, Math.ceil(ASTEROID_DEFAULTS.size / 4), this.level)
        );

        this.score += ASTEROID_DEFAULTS.largePoints;

        break;
      case Math.ceil(ASTEROID_DEFAULTS.size / 4):
        // A medium asteroid breaks into two smalls.
        this.asteroids.push(
          new Asteroid(asteroid.x, asteroid.y, Math.ceil(ASTEROID_DEFAULTS.size / 8), this.level),
          new Asteroid(asteroid.x, asteroid.y, Math.ceil(ASTEROID_DEFAULTS.size / 8), this.level)
        );

        this.score += ASTEROID_DEFAULTS.mediumPoints;

        break;
      default:
        this.score += ASTEROID_DEFAULTS.smallPoints;

        break;
    }

    if (this.score > this.highScore) {
      this.highScore = this.score;
    }

    this.asteroids.splice(index, 1);

    if (this.asteroids.length <= 0) {
      this.level++;

      this.newLevel();
    }

    this.emitSnapshot();
  }

  private newGame(): void {
    this.level = 0;
    this.lives = GAME_DEFAULTS.lives;
    this.score = 0;
    this.ship = new Ship(this.width / 2, this.height / 2);

    this.newLevel();
    this.emitSnapshot();
  }

  private newLevel(): void {
    this.asteroids = createAsteroidBelt(this.ship, this.width, this.height, this.level);
    this.text = `Level ${this.level + 1}`;
    this.textOpacity = 1.0;
  }

  public onKeyDown(event: KeyboardEvent): void {
    if (this.ship.dead) {
      return;
    }

    switch (event.code) {
      case 'ArrowLeft':
        this.ship.rotation = ((360 / 180) * Math.PI) / GAME_DEFAULTS.fps;

        break;
      case 'ArrowRight':
        this.ship.rotation = ((-360 / 180) * Math.PI) / GAME_DEFAULTS.fps;

        break;
      case 'ArrowUp':
        this.ship.thrusting = true;

        break;
      case 'Space':
        this.ship.shootLaser();

        break;
      default:
        break;
    }
  }

  public onKeyUp(event: KeyboardEvent): void {
    if (this.ship.dead) {
      return;
    }

    switch (event.code) {
      case 'ArrowLeft':
      case 'ArrowRight':
        this.ship.rotation = 0;

        break;
      case 'ArrowUp':
        this.ship.thrusting = false;

        break;
      case 'Space':
        this.ship.canShoot = true;

        break;
      default:
        break;
    }
  }

  public update(): void {
    const ctx = this.element.getContext('2d');

    if (!ctx) {
      return;
    }

    const isExploding = this.ship.explodeTime > 0;
    const { height, width } = this.element;

    drawSpace(ctx, height, width);

    for (const asteroid of this.asteroids) {
      drawAsteroid(ctx, asteroid);
    }

    if (!this.ship.dead && !isExploding) {
      if (this.ship.blinkNum % 2 === 0) {
        drawShip(ctx, this.ship);
      }

      // Run down the invulnerability blink.
      if (this.ship.blinkNum > 0) {
        this.ship.blinkTime--;

        if (this.ship.blinkTime === 0) {
          this.ship.blinkTime = Math.ceil(SHIP_DEFAULTS.blinkDuration * GAME_DEFAULTS.fps);
          this.ship.blinkNum--;
        }
      }
    }

    for (const laser of this.ship.lasers) {
      drawLaser(ctx, laser);
    }

    for (const explosion of this.explosions) {
      drawExplosion(ctx, explosion);
    }

    // Shed the explosions that have burnt out.
    this.explosions = this.explosions.filter(({ particles }) => particles.length > 0);

    if (this.textOpacity >= 0) {
      drawText(ctx, this.text, this.textOpacity, height, width);

      this.textOpacity -= 1.0 / 2.5 / GAME_DEFAULTS.fps;
    }

    if (this.ship.dead) {
      this.newGame();
    }

    for (let i = 0; i < this.lives; i++) {
      drawBasicShip(
        ctx,
        {
          angle: 0.5 * Math.PI,
          radius: this.ship.radius,
          x: SHIP_DEFAULTS.size + i * SHIP_DEFAULTS.size * 1.2,
          y: SHIP_DEFAULTS.size,
        },
        isExploding && i === this.lives - 1 ? palette.ui.red : palette.greyScale.white
      );
    }

    drawScore(ctx, this.score, width);
    drawHighScore(ctx, this.highScore, width);

    // Laser hits.
    for (let i = this.asteroids.length - 1; i >= 0; i--) {
      const asteroid = this.asteroids[i];

      if (!asteroid) {
        continue;
      }

      for (let j = this.ship.lasers.length - 1; j >= 0; j--) {
        const laser = this.ship.lasers[j];

        if (
          !laser ||
          laser.explodeTime !== 0 ||
          distanceBetweenPoints(asteroid.x, asteroid.y, laser.x, laser.y) >= asteroid.radius
        ) {
          continue;
        }

        this.destroyAsteroid(i);

        laser.explodeTime = Math.ceil(0.1 * GAME_DEFAULTS.fps);
        this.explosions.push(new Explosion(laser.x, laser.y));

        break;
      }
    }

    if (isExploding) {
      this.ship.explodeTime--;

      if (this.ship.explodeTime === 0) {
        this.lives--;

        if (this.lives <= 0) {
          this.ship.dead = true;
          this.text = 'Game Over';
          this.textOpacity = 1.0;
        } else {
          this.ship = new Ship(width / 2, height / 2);
        }

        this.emitSnapshot();
      }
    } else {
      // Asteroid collisions, but only once the ship has stopped blinking.
      if (this.ship.blinkNum === 0) {
        for (let i = 0; i < this.asteroids.length; i++) {
          const asteroid = this.asteroids[i];

          if (
            !asteroid ||
            distanceBetweenPoints(this.ship.x, this.ship.y, asteroid.x, asteroid.y) >=
              this.ship.radius + asteroid.radius
          ) {
            continue;
          }

          this.destroyAsteroid(i);

          this.ship.explodeTime = Math.ceil(0.3 * GAME_DEFAULTS.fps);
          this.explosions.push(new Explosion(this.ship.x, this.ship.y));

          break;
        }
      }

      this.ship.angle += this.ship.rotation;
      this.ship.x += this.ship.thrust.x;
      this.ship.y += this.ship.thrust.y;
    }

    // Wrap the ship around the edges of the canvas.
    if (this.ship.x < 0 - this.ship.radius) {
      this.ship.x = width + this.ship.radius;
    }

    if (this.ship.x > width + this.ship.radius) {
      this.ship.x = 0 - this.ship.radius;
    }

    if (this.ship.y < 0 - this.ship.radius) {
      this.ship.y = height + this.ship.radius;
    }

    if (this.ship.y > height + this.ship.radius) {
      this.ship.y = 0 - this.ship.radius;
    }

    moveLasers(this.ship.lasers, height, width);
    moveAsteroids(this.asteroids, height, width);
  }
}

export default Game;
