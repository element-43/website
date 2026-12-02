import { useCallback, useSyncExternalStore } from 'react';

/**
 * Tracks whether a media query currently matches. Replaces `react-responsive` with the platform API, read
 * through `useSyncExternalStore` so the first render already has the right answer.
 * @param {string} query - a CSS media query, without the `@media` prefix.
 * @returns {boolean} true while the query matches.
 */
const useMediaQuery = (query: string): boolean => {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const mediaQueryList = window.matchMedia(query);

      mediaQueryList.addEventListener('change', onStoreChange);

      return () => mediaQueryList.removeEventListener('change', onStoreChange);
    },
    [query]
  );
  const getSnapshot = useCallback(() => window.matchMedia(query).matches, [query]);

  // The server snapshot is only reached if this is ever pre-rendered; false keeps the mobile layout first.
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
};

export default useMediaQuery;
