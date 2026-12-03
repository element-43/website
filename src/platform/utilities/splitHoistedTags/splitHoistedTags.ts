// types
import type { HoistedMarkup } from './types';

/**
 * React hoists `<title>`, `<meta>` and `<link>` to the front of the rendered string rather than into a
 * document head, because a pre-render only produces a fragment. Anchored to the start, and run until it
 * stops matching, so it takes the hoisted run and never a tag from inside the page itself.
 */
const HOISTED_TAG_PATTERN = /^(?:<title>[\s\S]*?<\/title>|<(?:meta|link)\b[^>]*\/?>)/;

/**
 * Separates the tags React hoisted to the front of a pre-rendered string from the markup of the page.
 * @param {string} rendered - the output of rendering the app to a string.
 * @returns {HoistedMarkup} the hoisted tags, for the document head, and the remaining page markup.
 */
const splitHoistedTags = (rendered: string): HoistedMarkup => {
  let body = rendered;
  const head: string[] = [];
  let match = HOISTED_TAG_PATTERN.exec(body);

  while (match) {
    head.push(match[0]);

    body = body.slice(match[0].length);
    match = HOISTED_TAG_PATTERN.exec(body);
  }

  return {
    body,
    head: head.join(''),
  };
};

export default splitHoistedTags;
