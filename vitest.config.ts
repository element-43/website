import { resolve } from 'node:path';
import { defineConfig, mergeConfig } from 'vitest/config';

// config
import viteConfig from './vite.config';

/**
 * Built on top of the Vite config, rather than beside it, so the alias, the `define`d globals and the React
 * plugin cannot drift apart from the ones the app is actually built with.
 */
export default defineConfig((configEnv) =>
  mergeConfig(
    viteConfig(configEnv),
    defineConfig({
      resolve: {
        alias: {
          '@test': resolve(import.meta.dirname, 'test'),
        },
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
        include: ['src/**/*.test.{ts,tsx}'],
        setupFiles: ['./test/setup.ts'],
        /**
         * The first test in a file pays for the module graph and for styled-components serialising a class
         * per tile — a single `Avatar` is 144 of them. That is comfortable locally and not on a two-core CI
         * runner, where the default 5s leaves nothing spare. The slow part is jsdom, not the component.
         */
        testTimeout: 20_000,
      },
    })
  )
);
