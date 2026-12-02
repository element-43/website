import react from '@vitejs/plugin-react';
import { copyFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { loadEnv } from 'vite';
import { defineConfig } from 'vitest/config';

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
    test: {
      coverage: {
        exclude: ['src/**/index.ts', 'src/**/types/**', 'src/main.ts'],
        include: ['src/**/*.{ts,tsx}'],
        provider: 'v8',
        reporter: ['text', 'lcov'],
      },
      css: false,
      environment: 'jsdom',
      globals: true,
      include: ['src/**/*.test.{ts,tsx}', 'test/**/*.{ts,tsx}'],
      setupFiles: ['./vitest.setup.ts'],
    },
  };
});
