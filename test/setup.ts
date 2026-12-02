import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

/**
 * jsdom does not implement `matchMedia`, which `useMediaQuery` relies upon. This stand-in understands the
 * `min-width`/`max-width` queries the theme uses and answers them from `window.innerWidth`, so tests see the
 * layout that jsdom's default 1024px viewport would really get.
 */
const matchMedia = (query: string): MediaQueryList => {
  const minWidth = /min-width:\s*(\d+)px/.exec(query);
  const maxWidth = /max-width:\s*(\d+)px/.exec(query);
  let matches = true;

  if (minWidth?.[1]) {
    matches = matches && window.innerWidth >= Number(minWidth[1]);
  }

  if (maxWidth?.[1]) {
    matches = matches && window.innerWidth <= Number(maxWidth[1]);
  }

  return {
    addEventListener: vi.fn(),
    addListener: vi.fn(),
    dispatchEvent: vi.fn(() => false),
    matches,
    media: query,
    onchange: null,
    removeEventListener: vi.fn(),
    removeListener: vi.fn(),
  };
};

window.matchMedia = matchMedia;

afterEach(() => cleanup());
