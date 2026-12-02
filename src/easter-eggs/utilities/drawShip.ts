// constants
import { GAME_DEFAULTS, SHIP_DEFAULTS, SPACE_DEFAULTS } from '@/easter-eggs/constants';

// defaults
import { palette } from '@/platform/defaults';

// models
import type Ship from '@/easter-eggs/models/Ship';

// utilities
import drawBasicShip from './drawBasicShip';

const THRUST = 5; // acceleration, in pixels per second per second

const drawShip = (ctx: CanvasRenderingContext2D, ship: Ship): void => {
  drawBasicShip(ctx, {
    angle: ship.angle,
    radius: ship.radius,
    x: ship.x,
    y: ship.y,
  });

  if (!ship.thrusting) {
    // slow the ship down when not thrusting
    ship.thrust.x -= (SPACE_DEFAULTS.friction * ship.thrust.x) / GAME_DEFAULTS.fps;
    ship.thrust.y -= (SPACE_DEFAULTS.friction * ship.thrust.y) / GAME_DEFAULTS.fps;

    return;
  }

  ship.thrust.x += (THRUST * Math.cos(ship.angle)) / GAME_DEFAULTS.fps;
  ship.thrust.y -= (THRUST * Math.sin(ship.angle)) / GAME_DEFAULTS.fps;

  if (ship.blinkNum % 2 !== 0) {
    return;
  }

  ctx.fillStyle = palette.ui.red;
  ctx.lineWidth = SHIP_DEFAULTS.size / 10;
  ctx.strokeStyle = palette.ui.yellow;

  ctx.beginPath();
  // rear left
  ctx.moveTo(
    ship.x - ship.radius * ((2 / 3) * Math.cos(ship.angle) + 0.5 * Math.sin(ship.angle)),
    ship.y + ship.radius * ((2 / 3) * Math.sin(ship.angle) - 0.5 * Math.cos(ship.angle))
  );
  // rear centre, behind the ship
  ctx.lineTo(
    ship.x - ((ship.radius * 5) / 3) * Math.cos(ship.angle),
    ship.y + ((ship.radius * 5) / 3) * Math.sin(ship.angle)
  );
  // rear right
  ctx.lineTo(
    ship.x - ship.radius * ((2 / 3) * Math.cos(ship.angle) - 0.5 * Math.sin(ship.angle)),
    ship.y + ship.radius * ((2 / 3) * Math.sin(ship.angle) + 0.5 * Math.cos(ship.angle))
  );
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
};

export default drawShip;
