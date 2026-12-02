import { useContext } from 'react';
import { useStore as useZustandStore } from 'zustand';

// providers
import { context } from '@/platform/providers/StoreProvider';

// types
import type { State } from '@/platform/types';

/**
 * Reads a slice of the application store.
 * @param {Function} selector - picks the value to subscribe to.
 * @returns {unknown} the selected value, re-rendering only when it changes.
 * @throws {Error} when used outside of a `StoreProvider`.
 */
const useStore = <Selected>(selector: (state: State) => Selected): Selected => {
  const store = useContext(context);

  if (!store) {
    throw new Error('useStore() must be used within a <StoreProvider />');
  }

  return useZustandStore(store, selector);
};

export default useStore;
