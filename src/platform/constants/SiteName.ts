/**
 * The site name, from the environment so the HTML shell and the app agree on it. The fallback keeps a build
 * that was run without an env file from rendering an empty title.
 */
const SITE_NAME = import.meta.env.VITE_TITLE || 'Element 43';

export default SITE_NAME;
