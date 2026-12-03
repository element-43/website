// constants
import { SITE_DESCRIPTION, SITE_NAME } from '@/platform/constants';
import { COMPANY } from '@/content/constants';

// defaults
import { palette } from '@/platform/defaults';

/**
 * Builds the web app manifest the build writes to `dist`. Generated rather than kept in `public/`, so the
 * name, the description and the theme colour are the same ones the rest of the site reads.
 * @returns {string} the manifest, as JSON.
 */
const createWebManifest = (): string =>
  `${JSON.stringify(
    {
      background_color: palette.greyScale.white,
      description: SITE_DESCRIPTION,
      display: 'standalone',
      icons: [
        { purpose: 'any', sizes: '192x192', src: 'icon-192.png', type: 'image/png' },
        { purpose: 'any', sizes: '512x512', src: 'icon-512.png', type: 'image/png' },
      ],
      name: COMPANY.legalName,
      // Relative to the base rather than to an origin, so the manifest is valid wherever it is served from.
      scope: import.meta.env.BASE_URL,
      short_name: SITE_NAME,
      start_url: import.meta.env.BASE_URL,
      theme_color: palette.brand.purple500,
    },
    null,
    2
  )}\n`;

export default createWebManifest;
