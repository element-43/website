import {
  type ChangeEvent,
  type FC,
  type KeyboardEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useNavigate } from 'react-router';
import styled, { css, keyframes } from 'styled-components';

// defaults
import { palette, typography } from '@/platform/defaults';

// hooks
import { usePrevious, useStore } from '@/platform/hooks';

// utilities
import { createCommands, resolveCommand } from './utilities';

const PANEL_HEIGHT = '14rem';

const slideDownAnimation = keyframes`
  from { top: -${PANEL_HEIGHT}; }
  to { top: 0; }
`;
const slideUpAnimation = keyframes`
  from { top: 0; }
  to { top: -${PANEL_HEIGHT}; }
`;
const Caret = styled.span`
  color: ${palette.brand.green300};
  flex-shrink: 0;
`;
const Input = styled.input`
  background-color: transparent;
  border: none;
  color: ${palette.greyScale.white};
  flex: 1;
  font-family: ${typography.monoFontFamily};
  font-size: 1rem;
  line-height: 1.6rem;
  outline: 0;
  padding: 0;
`;
const InputRow = styled.div`
  align-items: center;
  display: flex;
  flex-direction: row;
  gap: 0.5rem;
`;
const Output = styled.pre`
  color: ${palette.greyScale.grey};
  flex: 1;
  font-family: ${typography.monoFontFamily};
  font-size: 0.85rem;
  line-height: 1.2rem;
  margin: 0;
  overflow-y: auto;
  white-space: pre-wrap;
`;
const Inner = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  height: 100%;
  padding: 0.8rem 1rem;
`;
const Wrapper = styled.div<{ $open: boolean; $prevOpen: boolean | undefined }>`
  background-color: ${palette.greyScale.semiTransparentBlack};
  border-bottom: 0.15rem solid ${palette.brand.green500};
  color: ${palette.greyScale.white};
  height: ${PANEL_HEIGHT};
  left: 0;
  position: fixed;
  right: 0;
  z-index: 10000;
  ${({ $open }) => !$open && `display: none;`}
  ${({ $open, $prevOpen }) => {
    if ($prevOpen === undefined || $prevOpen === $open) {
      return '';
    }

    return $open
      ? css`
          animation: 200ms forwards ${slideDownAnimation};
          display: block;
          top: -${PANEL_HEIGHT};
        `
      : css`
          animation: 200ms forwards ${slideUpAnimation};
          display: block;
          top: 0;
        `;
  }}
`;

const BANNER = ['Element 43 // type /help for the manifest.'];

/**
 * A fake command line, hidden behind the backtick key. Everything it can do is also reachable through the
 * normal navigation, so it is decoration rather than a requirement.
 */
const Terminal: FC = () => {
  const closeTerminal = useStore((state) => state.closeTerminal);
  const openAsteroids = useStore((state) => state.openAsteroids);
  const openTerminal = useStore((state) => state.openTerminal);
  const setBarrelRolling = useStore((state) => state.setBarrelRolling);
  const terminalOpen = useStore((state) => state.terminalOpen);
  const prevTerminalOpen = usePrevious<boolean | undefined>(terminalOpen);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLPreElement>(null);
  const commands = useMemo(() => createCommands(), []);
  const [lines, setLines] = useState<string[]>(BANNER);
  const [value, setValue] = useState<string>('');
  const print = useCallback((...newLines: string[]) => setLines((current) => [...current, ...newLines]), []);
  const handleAnimationEnd = () => {
    if (terminalOpen) {
      inputRef.current?.focus();

      return;
    }

    inputRef.current?.blur();
  };
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    // The backtick toggles the terminal, so it never becomes part of the input.
    if (!event.target.value.includes('`')) {
      setValue(event.target.value);
    }
  };
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter') {
      return;
    }

    const input = value.trim();

    setValue('');

    if (!input) {
      return;
    }

    print(`> ${input}`);

    const command = resolveCommand(commands, input);

    if (!command) {
      print(`${input}: command not found. Try /help.`);

      return;
    }

    command.handler({
      closeTerminal,
      navigate: (route) => void navigate(route),
      openAsteroids,
      print,
      reset: () => setLines(BANNER),
      setBarrelRolling,
    });
  };

  // Toggle on the backtick key.
  useEffect(() => {
    const handleKeyUp = (event: globalThis.KeyboardEvent) => {
      if (event.code !== 'Backquote') {
        return;
      }

      if (terminalOpen) {
        closeTerminal();

        return;
      }

      openTerminal();
    };

    window.addEventListener('keyup', handleKeyUp);

    return () => window.removeEventListener('keyup', handleKeyUp);
  }, [closeTerminal, openTerminal, terminalOpen]);

  // Keep the newest output in view.
  useEffect(() => {
    const element = outputRef.current;

    if (element) {
      element.scrollTop = element.scrollHeight;
    }
  }, [lines]);

  return (
    <Wrapper $open={terminalOpen} $prevOpen={prevTerminalOpen} onAnimationEnd={handleAnimationEnd}>
      <Inner>
        <Output ref={outputRef}>{lines.join('\n')}</Output>
        <InputRow>
          <Caret aria-hidden="true">&gt;</Caret>
          <Input
            aria-label="Terminal input"
            autoComplete="off"
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            ref={inputRef}
            spellCheck={false}
            type="text"
            value={value}
          />
        </InputRow>
      </Inner>
    </Wrapper>
  );
};

export default Terminal;
