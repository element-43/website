interface Slice {
  // state
  asteroidsOpen: boolean;
  barrelRolling: boolean;
  highScore: number;
  terminalOpen: boolean;

  // actions
  closeAsteroids: () => void;
  closeTerminal: () => void;
  openAsteroids: () => void;
  openTerminal: () => void;
  setBarrelRolling: (barrelRolling: boolean) => void;
  setHighScore: (highScore: number) => void;
}

export default Slice;
