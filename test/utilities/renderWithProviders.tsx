import { render, type RenderOptions, type RenderResult } from '@testing-library/react';
import { type ReactElement, type ReactNode } from 'react';
import { MemoryRouter } from 'react-router';

// providers
import { StoreProvider } from '@/platform/providers';

// test utilities
import createTestLogger from './createTestLogger';

// utilities
import { createAppStore } from '@/platform/utilities';

/**
 * Renders a tree inside the store and router providers that every component in this app expects.
 */
const renderWithProviders = (
  ui: ReactElement,
  { initialEntries = ['/'], ...options }: RenderOptions & { initialEntries?: string[] } = {}
): RenderResult => {
  const store = createAppStore({ logger: createTestLogger() });
  const Wrapper = ({ children }: { children: ReactNode }) => (
    <StoreProvider store={store}>
      <MemoryRouter initialEntries={initialEntries}>{children}</MemoryRouter>
    </StoreProvider>
  );

  return render(ui, { wrapper: Wrapper, ...options });
};

export default renderWithProviders;
