import type GameSnapshot from './GameSnapshot';

interface GameOptions {
  element: HTMLCanvasElement;
  height: number;
  highScore: number;
  onSnapshot?: (snapshot: GameSnapshot) => void;
  width: number;
}

export default GameOptions;
