// utilities
import isLocalStorageAvailable from '@/platform/utilities/isLocalStorageAvailable';

/**
 * Reads the persisted asteroids high score.
 * @param {string} key - the `localStorage` key the score is held against.
 * @returns {number} the persisted high score, or 0 when there is none.
 */
const readHighScore = (key: string): number => {
  if (!isLocalStorageAvailable()) {
    return 0;
  }

  const value = window.localStorage.getItem(key);
  const parsed = value ? Number.parseInt(value, 10) : 0;

  return Number.isNaN(parsed) ? 0 : parsed;
};

export default readHighScore;
