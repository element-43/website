/// <reference types="vite/client" />

/**
 * Injected by Vite's `define`, from the version in package.json.
 */
declare const __APP_VERSION__: string;

interface ImportMetaEnv {
  readonly VITE_BASE_URL?: string;
  readonly VITE_DESCRIPTION: string;
  readonly VITE_LOG_LEVEL?: string;
  readonly VITE_SITE_URL?: string;
  readonly VITE_TITLE: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
