import { createStore } from 'zustand/vanilla';

// slices
import createApplicationSlice from '@/platform/slices/createApplicationSlice';
import createEasterEggsSlice from '@/easter-eggs/slices/createEasterEggsSlice';
import createLayoutSlice from '@/platform/slices/createLayoutSlice';

// types
import type { SliceOptions, State, Store } from '@/platform/types';

/**
 * Composes each slice into the application store.
 * @param {SliceOptions} options - the options handed to every slice.
 * @returns {Store} a vanilla store, so it can be created once per app instance and shared via context.
 */
const createAppStore = (options: SliceOptions): Store =>
  createStore<State>()((...args) => ({
    ...createApplicationSlice(options)(...args),
    ...createEasterEggsSlice(options)(...args),
    ...createLayoutSlice(options)(...args),
  }));

export default createAppStore;
