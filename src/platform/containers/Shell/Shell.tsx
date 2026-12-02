import { type FC } from 'react';

// components
import { AsteroidsGame, BarrelRoll, KonamiCode, Terminal } from '@/easter-eggs/components';

// containers
import ScrollToTop from '@/platform/containers/ScrollToTop';

// hooks
import { useStore } from '@/platform/hooks';

// types
import type { Props } from './types';

/**
 * Everything that sits alongside the routed page: the easter eggs, and the scroll reset.
 */
const Shell: FC<Props> = ({ children }) => {
  const asteroidsOpen = useStore((state) => state.asteroidsOpen);
  const closeAsteroids = useStore((state) => state.closeAsteroids);

  return (
    <>
      <ScrollToTop />
      <KonamiCode />
      <BarrelRoll />
      <Terminal />
      {asteroidsOpen && <AsteroidsGame onClose={closeAsteroids} />}
      {children}
    </>
  );
};

export default Shell;
