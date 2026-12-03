/**
 * The origin the site is served from, without a trailing slash. An unset GitHub variable arrives as an empty
 * string, so the fallback is what keeps a production build from emitting relative canonical URLs.
 */
const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://element43.xyz').replace(/\/+$/, '');

export default SITE_URL;
