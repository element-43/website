import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

import {
  NOT_FOUND_ROUTE,
  PRERENDER_ROUTES,
  createLlms,
  createManifest,
  createRobots,
  createSiteMapXml,
  render,
} from '../.prerender/prerender.js';

const ROOT = resolve(import.meta.dirname, '..');
const DIST = resolve(ROOT, 'dist');

// The shell Vite built. Its own title and description are placeholders for the dev server; every
// pre-rendered document carries the real ones for its route, so the shell's are dropped to avoid a
// second, wrong <title> that a crawler would read first.
const TEMPLATE_HEAD_TAGS = [/<title>[\s\S]*?<\/title>\s*/, /<meta\s+name="description"[^>]*>\s*/];

const ROOT_ELEMENT = '<div id="root"></div>';

/**
 * Builds the document for a route out of the shell and the route's render.
 */
const createDocument = (template, { body, head }) => {
  const shell = TEMPLATE_HEAD_TAGS.reduce((html, pattern) => html.replace(pattern, ''), template);

  if (!shell.includes(ROOT_ELEMENT)) {
    throw new Error(`prerender: could not find "${ROOT_ELEMENT}" in the built index.html`);
  }

  return shell.replace('</head>', `${head}</head>`).replace(ROOT_ELEMENT, `<div id="root">${body}</div>`);
};

/**
 * The file in `dist` a route's document is written to. A directory with its own index.html, so GitHub
 * Pages serves the route with a 200 rather than falling through to 404.html.
 */
const resolveOutputPath = (route) =>
  route === '/' ? resolve(DIST, 'index.html') : resolve(DIST, `.${route}/index.html`);

const template = await readFile(resolve(DIST, 'index.html'), 'utf8');
const documents = new Map();

for (const route of PRERENDER_ROUTES) {
  documents.set(resolveOutputPath(route), createDocument(template, render(route)));
}

// Anything the build did not produce a document for. GitHub Pages serves this, with a 404 status, which is
// the right answer for an address that does not exist and still boots the app for the visitor.
documents.set(resolve(DIST, '404.html'), createDocument(template, render(NOT_FOUND_ROUTE)));

// Written here rather than kept in `public/`, so the sitemap is built from the same route list the documents
// are, and robots.txt points at it with whatever origin the build was given.
documents.set(resolve(DIST, 'sitemap.xml'), createSiteMapXml());
documents.set(resolve(DIST, 'robots.txt'), createRobots());
documents.set(resolve(DIST, 'site.webmanifest'), createManifest());
documents.set(resolve(DIST, 'llms.txt'), createLlms());

for (const [path, document] of documents) {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, document, 'utf8');

  console.info(`prerender: wrote ${path.slice(DIST.length + 1)}`);
}
