import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { ServerStyleSheet } from 'styled-components';

// containers
import App from '@/platform/containers/App';

// enums
import { AppRouteEnum, LogLevelEnum } from '@/platform/enums';

// types
import type { PrerenderedPage } from '@/platform/types';

// utilities
import {
  createLlmsTxt,
  createLogger,
  createRobotsTxt,
  createSitemap,
  createWebManifest,
  splitHoistedTags,
} from '@/platform/utilities';

/**
 * Every route the build writes a document for. Taken from the enum, so a new page is pre-rendered without
 * anyone remembering to add it here.
 */
export const PRERENDER_ROUTES: string[] = Object.values(AppRouteEnum);

/**
 * The route whose render becomes `404.html`. GitHub Pages serves that file, with a 404 status, for any
 * address the build did not produce a document for.
 */
export const NOT_FOUND_ROUTE: string = AppRouteEnum.GameOver;

/**
 * The sitemap listing every indexable route. The game-over page is left out: it is what a visitor is shown
 * for an address that does not exist, and it carries `noindex` for the same reason.
 * @returns {string} the sitemap, as XML.
 */
export const createSiteMapXml = (): string =>
  createSitemap(PRERENDER_ROUTES.filter((route) => route !== NOT_FOUND_ROUTE));

/**
 * The robots.txt pointing crawlers at the sitemap.
 * @returns {string} the contents of robots.txt.
 */
export const createRobots = (): string => createRobotsTxt();

/**
 * The web app manifest.
 * @returns {string} the manifest, as JSON.
 */
export const createManifest = (): string => createWebManifest();

/**
 * The site as one Markdown file, for an assistant that would rather read that than crawl seven pages.
 * @returns {string} the contents of llms.txt.
 */
export const createLlms = (): string => createLlmsTxt();

/**
 * Renders a route to static markup at build time, so the document a crawler is served already holds the
 * page's copy and metadata rather than an empty root element.
 * @param {string} route - the route to render, as it appears in `AppRouteEnum`.
 * @returns {PrerenderedPage} the markup for the root element, and the tags for the document head.
 */
export const render = (route: string): PrerenderedPage => {
  const logger = createLogger(LogLevelEnum.Silent);
  const sheet = new ServerStyleSheet();

  try {
    // `basename` is read from the same place in the browser, so the location has to carry it too.
    const location = `${import.meta.env.BASE_URL}${route.slice(1)}`;
    const { body, head } = splitHoistedTags(
      renderToString(sheet.collectStyles(createElement(App, { location, logger })))
    );

    return {
      body,
      // The critical CSS, so the first paint is styled without waiting for the bundle.
      head: `${head}${sheet.getStyleTags()}`,
    };
  } finally {
    sheet.seal();
  }
};
