// models
import Particle from './Particle';

const PARTICLE_COUNT = 20;

class Explosion {
  public particles: Particle[];
  public x: number;
  public y: number;

  constructor(x: number, y: number) {
    this.particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle(x, y));
    this.x = x;
    this.y = y;
  }
}

export default Explosion;
