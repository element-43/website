// constants
import { HIGH_SCORE_STORAGE_KEY } from '@/easter-eggs/constants';

// types
import type { Slice } from './types';
import type { SliceOptions, StateCreator } from '@/platform/types';

// utilities
import { readHighScore, writeHighScore } from './utilities';

const createEasterEggsSlice: (options: SliceOptions) => StateCreator<Slice> =
  ({ logger }) =>
  (set) => {
    return {
      // state
      asteroidsOpen: false,
      barrelRolling: false,
      highScore: readHighScore(HIGH_SCORE_STORAGE_KEY),
      terminalOpen: false,

      // actions
      closeAsteroids: () => set({ asteroidsOpen: false }),
      closeTerminal: () => set({ terminalOpen: false }),
      openAsteroids: () => {
        logger.debug(`${createEasterEggsSlice.name}: opening asteroids`);

        set({ asteroidsOpen: true, terminalOpen: false });
      },
      openTerminal: () => set({ terminalOpen: true }),
      setBarrelRolling: (barrelRolling) => set({ barrelRolling }),
      setHighScore: (highScore) => {
        writeHighScore(HIGH_SCORE_STORAGE_KEY, highScore);

        set({ highScore });
      },
    };
  };

export default createEasterEggsSlice;
