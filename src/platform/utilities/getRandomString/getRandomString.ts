const POSSIBLE_CHARACTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

/**
 * Creates a random alphabetical string, used to generate collision-free class names.
 * @param {number} length - the length of the string, defaults to 5.
 * @returns {string} a random string.
 */
const getRandomString = (length = 5): string =>
  Array.from({ length }, () => POSSIBLE_CHARACTERS[Math.floor(Math.random() * POSSIBLE_CHARACTERS.length)] ?? 'a').join(
    ''
  );

export default getRandomString;
