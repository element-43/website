// utilities
import createCanonicalUrl from '@/platform/utilities/createCanonicalUrl';

/**
 * Builds the sitemap the build writes to `dist`.
 *
 * Every URL is the canonical one, so the sitemap, the canonical tags and the pages a crawler is served can
 * never disagree about which address a page lives at.
 * @param {string[]} routes - the routes to list, as they appear in `AppRouteEnum`.
 * @returns {string} the sitemap, as XML.
 */
const createSitemap = (routes: string[]): string => {
  const urls = [...new Set(routes.map(createCanonicalUrl))]
    .sort()
    .map((url) => `  <url>\n    <loc>${url}</loc>\n  </url>`)
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
};

export default createSitemap;
