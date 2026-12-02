import react from '@vitejs/plugin-react';
import { copyFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    base: env.VITE_BASE_URL ?? '/',
    build: {
      outDir: 'dist',
      sourcemap: true,
    },
    define: {
      __APP_VERSION__: JSON.stringify(process.env.npm_package_version ?? '0.0.0'),
    },
    plugins: [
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
              .replaceAll('%VITE_TITLE%', env.VITE_TITLE || 'Element 43'),
          order: 'pre' as const,
        },
      },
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
    server: {
      host: true,
      port: Number(env.PORT ?? 8080),
      strictPort: false,
    },
  };
});
