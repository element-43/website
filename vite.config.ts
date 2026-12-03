import react from '@vitejs/plugin-react';
import { existsSync } from 'node:fs';
import { copyFile } from 'node:fs/promises';
import { extname, resolve } from 'node:path';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ isPreview, isSsrBuild, mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    // GitHub Pages serves a directory's own index.html before it falls through to 404.html, and the build
    // pre-renders one per route. `preview` has to do the same, or its SPA fallback hands every deep link the
    // home page's document and hides what actually ships. The dev server keeps the fallback, having no
    // pre-rendered documents to serve.
    appType: isPreview ? 'mpa' : 'spa',
    base: env.VITE_BASE_URL ?? '/',
    build: isSsrBuild
      ? {
          // The pre-render bundle is a build artefact consumed by `scripts/prerender.mjs`, not something
          // that ships, so it goes somewhere other than `dist` and needs no source maps.
          outDir: '.prerender',
        }
      : {
          outDir: 'dist',
          sourcemap: true,
        },
    define: {
      __APP_VERSION__: JSON.stringify(process.env.npm_package_version ?? '0.0.0'),
    },
    plugins: [
      // Both of these act on `dist`, which the pre-render bundle's build does not produce.
      ...(isSsrBuild
        ? []
        : [
            {
              // GitHub Pages redirects `/about` to `/about/` before serving that directory's index.html.
              // `preview` resolves the trailing-slash form but never redirects to it, so without this every
              // deep link 404s locally while working in production.
              configurePreviewServer: (server) => {
                server.middlewares.use((request, response, next) => {
                  const [path = '/', query] = (request.url ?? '/').split('?');

                  if (path.endsWith('/') || extname(path)) {
                    next();

                    return;
                  }

                  if (!existsSync(resolve(import.meta.dirname, 'dist', `.${path}`, 'index.html'))) {
                    next();

                    return;
                  }

                  response.statusCode = 301;
                  response.setHeader('location', `${path}/${query ? `?${query}` : ''}`);
                  response.end();
                });
              },
              name: 'preview-directory-redirect',
            },
            {
              // GitHub Pages serves 404.html for unknown paths; giving it the app means deep links still resolve.
              closeBundle: async () => {
                await copyFile(
                  resolve(import.meta.dirname, 'dist/index.html'),
                  resolve(import.meta.dirname, 'dist/404.html')
                );
              },
              name: 'spa-404-fallback',
            },
            {
              // Resolves the placeholders in index.html before Vite does, so an empty value still yields a title.
              name: 'html-env-fallbacks',
              transformIndexHtml: {
                handler: (html: string) =>
                  html
                    .replaceAll(
                      '%VITE_DESCRIPTION%',
                      env.VITE_DESCRIPTION ||
                        'Element 43 Consulting Limited \u2014 independent software engineering, cloud and AI consultancy.'
                    )
                    .replaceAll('%VITE_TITLE%', env.VITE_TITLE || 'Element 43')
                    .replaceAll('%VITE_BASE_URL%', env.VITE_BASE_URL || '/'),
                order: 'pre' as const,
              },
            },
          ]),
      react({
        babel: {
          plugins: [['babel-plugin-styled-components', { displayName: mode !== 'production' }]],
        },
      }),
    ],
    resolve: {
      alias: {
        '@': resolve(import.meta.dirname, 'src'),
      },
    },
    ssr: {
      // Left external, styled-components resolves to its CommonJS build and its default export arrives
      // undefined under Node's ESM loader. Bundling it lets Vite sort the interop out.
      noExternal: ['styled-components'],
    },
    server: {
      host: true,
      port: Number(env.PORT ?? 8080),
      strictPort: false,
    },
  };
});
