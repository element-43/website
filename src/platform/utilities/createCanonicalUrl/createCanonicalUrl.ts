// constants
import { SITE_URL } from '@/platform/constants';

/**
 * The absolute URL a route should be indexed under.
 *
 * GitHub Pages serves a route from its own directory, so `/about/` resolves to a document directly while
 * `/about` only gets there by redirect. The trailing-slash form is therefore the one that canonical tags and
 * the sitemap point at, and the home page is the single exception, being the origin itself.
 * @param {string} pathname - the route, as the router reports it.
 * @returns {string} the absolute, canonical URL.
 */
const createCanonicalUrl = (pathname: string): string => {
  const route = `${import.meta.env.BASE_URL}${pathname.replace(/^\/+/, '')}`.replace(/\/+$/, '');

  return route === '' ? `${SITE_URL}/` : `${SITE_URL}${route}/`;
};

export default createCanonicalUrl;
