// types
import type { Slice } from './types';
import type { SliceOptions, StateCreator } from '@/platform/types';

const createApplicationSlice: (options: SliceOptions) => StateCreator<Slice> =
  ({ logger }) =>
  () => {
    return {
      // state
      environment: import.meta.env.MODE ?? null,
      logger,
      version: __APP_VERSION__ ?? null,
    };
  };

export default createApplicationSlice;
