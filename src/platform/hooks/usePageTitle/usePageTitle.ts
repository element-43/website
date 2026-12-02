import { useEffect } from 'react';

// hooks
import useStore from '@/platform/hooks/useStore';

/**
 * Pushes the current page's title into the store, so the header and document title stay in step.
 * @param {string} title - the page title, without the site name.
 */
const usePageTitle = (title: string): void => {
  const setTitle = useStore((state) => state.setTitle);

  useEffect(() => {
    setTitle(title);

    return () => setTitle(null);
  }, [setTitle, title]);
};

export default usePageTitle;
