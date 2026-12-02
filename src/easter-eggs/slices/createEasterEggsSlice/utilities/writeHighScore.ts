// utilities
import isLocalStorageAvailable from '@/platform/utilities/isLocalStorageAvailable';

/**
 * Persists the asteroids high score, quietly doing nothing when `localStorage` is unavailable.
 * @param {string} key - the `localStorage` key to hold the score against.
 * @param {number} highScore - the score to persist.
 */
const writeHighScore = (key: string, highScore: number): void => {
  if (!isLocalStorageAvailable()) {
    return;
  }

  window.localStorage.setItem(key, String(highScore));
};

export default writeHighScore;
