import { beforeEach, describe, expect, it } from 'vitest';

// test utilities
import { createTestLogger } from '@test/utilities';

// types
import type { Store } from '@/platform/types';

// utilities
import createAppStore from './createAppStore';

describe('createAppStore()', () => {
  let store: Store;

  beforeEach(() => {
    window.localStorage.clear();

    store = createAppStore({ logger: createTestLogger() });
  });

  it('should compose every slice into one state', () => {
    const state = store.getState();

    expect(state.environment).not.toBeNull();
    expect(state.asteroidsOpen).toBe(false);
    expect(state.menuOpen).toBe(false);
    expect(state.terminalOpen).toBe(false);
    expect(state.title).toBeNull();
  });

  describe('layout', () => {
    it('should open and close the menu', () => {
      store.getState().openMenu();

      expect(store.getState().menuOpen).toBe(true);

      store.getState().closeMenu();

      expect(store.getState().menuOpen).toBe(false);
    });

    it('should set and clear the title', () => {
      store.getState().setTitle('Portfolio');

      expect(store.getState().title).toBe('Portfolio');

      store.getState().setTitle(null);

      expect(store.getState().title).toBeNull();
    });
  });

  describe('easter eggs', () => {
    it('should open the asteroids game and close the terminal with it', () => {
      store.getState().openTerminal();
      store.getState().openAsteroids();

      expect(store.getState().asteroidsOpen).toBe(true);
      expect(store.getState().terminalOpen).toBe(false);
    });

    it('should close the asteroids game', () => {
      store.getState().openAsteroids();
      store.getState().closeAsteroids();

      expect(store.getState().asteroidsOpen).toBe(false);
    });

    it('should set the barrel roll, rather than toggle it', () => {
      store.getState().setBarrelRolling(true);
      store.getState().setBarrelRolling(true);

      expect(store.getState().barrelRolling).toBe(true);

      store.getState().setBarrelRolling(false);

      expect(store.getState().barrelRolling).toBe(false);
    });

    it('should persist the high score and read it back into a new store', () => {
      store.getState().setHighScore(430);

      expect(store.getState().highScore).toBe(430);

      expect(createAppStore({ logger: createTestLogger() }).getState().highScore).toBe(430);
    });

    it('should start with a zero high score when nothing is persisted', () => {
      expect(store.getState().highScore).toBe(0);
    });
  });
});
