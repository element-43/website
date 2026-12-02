import { createElement } from 'react';
import { createRoot } from 'react-dom/client';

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

  createRoot(rootElement).render(
    createElement(App, {
      logger,
    })
  );
}

window.addEventListener('DOMContentLoaded', onDOMContentLoaded);
