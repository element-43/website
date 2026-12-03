import { createElement } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';

// components
import App from '@/platform/containers/App';

// enums
import { LogLevelEnum } from '@/platform/utilities/createLogger';

// utilities
import createLogger from '@/platform/utilities/createLogger';

export function onDOMContentLoaded(): void {
  const logger = createLogger((import.meta.env.VITE_LOG_LEVEL as LogLevelEnum) ?? LogLevelEnum.Error);
  const rootElement = document.getElementById('root');

  if (!rootElement) {
    logger.error(`failed to find "root" element to render react app`);

    return;
  }

  const app = createElement(App, {
    logger,
  });

  // The build pre-renders every route, so in production the root already holds markup to hydrate. An empty
  // root means a dev server, or a document the pre-render did not produce, and the app mounts from scratch.
  if (rootElement.hasChildNodes()) {
    hydrateRoot(rootElement, app);

    return;
  }

  createRoot(rootElement).render(app);
}

window.addEventListener('DOMContentLoaded', onDOMContentLoaded);
