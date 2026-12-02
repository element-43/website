const TEST_KEY = '__storage_test';

/**
 * Checks whether `localStorage` can be written to.
 * @returns {boolean} true if `localStorage` is available, false otherwise.
 */
const isLocalStorageAvailable = (): boolean => {
  try {
    window.localStorage.setItem(TEST_KEY, TEST_KEY);
    window.localStorage.removeItem(TEST_KEY);

    return true;
  } catch {
    return false;
  }
};

export default isLocalStorageAvailable;
