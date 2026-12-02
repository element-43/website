import { type FC, useEffect } from 'react';
import { useLocation } from 'react-router';

/**
 * Returns to the top of the document on every navigation. Renders nothing.
 */
const ScrollToTop: FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;
