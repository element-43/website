interface CommandContext {
  closeTerminal: () => void;
  navigate: (route: string) => void;
  openAsteroids: () => void;
  print: (...lines: string[]) => void;
  reset: () => void;
  setBarrelRolling: (barrelRolling: boolean) => void;
}

export default CommandContext;
