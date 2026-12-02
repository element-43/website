import { type FC, useEffect } from 'react';

// components
import RollAnimation from '@/platform/components/RollAnimation';

// hooks
import { useStore } from '@/platform/hooks';

/**
 * Spins the whole page once, then hands control back. Renders nothing.
 */
const BarrelRoll: FC = () => {
  const barrelRolling = useStore((state) => state.barrelRolling);
  const setBarrelRolling = useStore((state) => state.setBarrelRolling);

  useEffect(() => {
    if (!barrelRolling) {
      return;
    }

    const handleAnimationEnd = (event: AnimationEvent) => {
      if (event.animationName !== RollAnimation.getName()) {
        return;
      }

      document.body.classList.remove('roll');
      setBarrelRolling(false);
    };

    document.body.addEventListener('animationend', handleAnimationEnd);
    document.body.classList.add('roll');

    return () => {
      document.body.removeEventListener('animationend', handleAnimationEnd);
      document.body.classList.remove('roll');
    };
  }, [barrelRolling, setBarrelRolling]);

  return null;
};

export default BarrelRoll;
