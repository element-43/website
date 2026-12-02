// types
import type { Slice } from './types';
import type { SliceOptions, StateCreator } from '@/platform/types';

const createLayoutSlice: (options: SliceOptions) => StateCreator<Slice> =
  ({ logger }) =>
  (set) => {
    return {
      // state
      menuOpen: false,
      title: null,

      // actions
      closeMenu: () => set({ menuOpen: false }),
      openMenu: () => set({ menuOpen: true }),
      setTitle: (title) => {
        logger.debug(`${createLayoutSlice.name}: setting title to "${title ?? 'null'}"`);

        set({ title });
      },
    };
  };

export default createLayoutSlice;
