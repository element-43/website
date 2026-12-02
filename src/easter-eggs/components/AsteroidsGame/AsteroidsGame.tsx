import { type FC, useEffect, useRef } from 'react';
import styled from 'styled-components';

// components
import Button from '@/platform/components/Button';

// constants
import { GAME_DEFAULTS } from '@/easter-eggs/constants';

// defaults
import { media, palette } from '@/platform/defaults';

// hooks
import { useStore } from '@/platform/hooks';

// models
import Game from '@/easter-eggs/models/Game';

// types
import type { Props } from './types';

const Canvas = styled.canvas`
  border: 0.15rem solid ${palette.greyScale.black};
  height: auto;
  max-width: 100%;
  width: 100%;

  ${media.tabletAndUp`
    width: auto;
  `}
`;
const Container = styled.div`
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  height: 100%;
  justify-content: center;
  padding: 1rem;
  width: 100%;
`;
const Hint = styled.small`
  color: ${palette.greyScale.lightGrey};
  font-size: 1.1rem;
  text-align: center;
`;
const Wrapper = styled.div`
  background-color: ${palette.greyScale.darkGrey};
  bottom: 0;
  left: 0;
  position: fixed;
  right: 0;
  top: 0;
  z-index: 9999;
`;

/**
 * The Konami code pay-off. Owns the canvas and the frame timer; the game itself is a plain class.
 */
const AsteroidsGame: FC<Props> = ({ onClose }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const highScore = useStore((state) => state.highScore);
  const setHighScore = useStore((state) => state.setHighScore);
  // Held in a ref so a new high score does not restart the game.
  const highScoreRef = useRef<number>(highScore);

  useEffect(() => {
    const element = canvasRef.current;

    if (!element) {
      return;
    }

    const game = new Game({
      element,
      height: GAME_DEFAULTS.height,
      highScore: highScoreRef.current,
      onSnapshot: ({ highScore: snapshotHighScore }) => {
        if (snapshotHighScore > highScoreRef.current) {
          highScoreRef.current = snapshotHighScore;

          setHighScore(snapshotHighScore);
        }
      },
      width: GAME_DEFAULTS.width,
    });
    const handleKeyDown = (event: KeyboardEvent) => {
      // Stop the arrow keys and space bar from scrolling the page behind the game.
      if (['ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'Space'].includes(event.code)) {
        event.preventDefault();
      }

      if (event.code === 'Escape') {
        onClose();

        return;
      }

      game.onKeyDown(event);
    };
    const handleKeyUp = (event: KeyboardEvent) => game.onKeyUp(event);
    const intervalId = window.setInterval(() => game.update(), 1000 / GAME_DEFAULTS.fps);

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('keyup', handleKeyUp);
      window.clearInterval(intervalId);
    };
  }, [onClose, setHighScore]);

  return (
    <Wrapper>
      <Container>
        <Canvas height={GAME_DEFAULTS.height} ref={canvasRef} width={GAME_DEFAULTS.width} />
        <Hint>Arrow keys to fly, space to shoot, escape to run away</Hint>
        <Button onClick={onClose}>I Quit</Button>
      </Container>
    </Wrapper>
  );
};

export default AsteroidsGame;
