import { type FC, useEffect, useRef } from 'react';

// constants
import { KONAMI_CODE } from '@/easter-eggs/constants';

// hooks
import { useStore } from '@/platform/hooks';

/**
 * Listens for the Konami code and opens the Asteroids game when it lands. Renders nothing.
 */
const KonamiCode: FC = () => {
  const openAsteroids = useStore((state) => state.openAsteroids);
  const positionRef = useRef<number>(0);

  useEffect(() => {
    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.code !== KONAMI_CODE[positionRef.current]) {
        positionRef.current = 0;

        return;
      }

      positionRef.current += 1;

      if (positionRef.current >= KONAMI_CODE.length) {
        positionRef.current = 0;

        openAsteroids();
      }
    };

    window.addEventListener('keyup', handleKeyUp);

    return () => window.removeEventListener('keyup', handleKeyUp);
  }, [openAsteroids]);

  return null;
};

export default KonamiCode;
