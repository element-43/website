// constants
import { SITE_URL } from '@/platform/constants';

/**
 * The absolute URL of a file in `public`. Structured data and social metadata are read off-site, where a
 * path relative to the document means nothing.
 * @param {string} path - the path as the content data holds it, relative to `public` and without a leading slash.
 * @returns {string} the absolute URL.
 */
const createAssetUrl = (path: string): string => `${SITE_URL}${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export default createAssetUrl;
