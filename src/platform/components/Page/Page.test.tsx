import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

// constants
import { MENU_ITEMS } from '@/platform/constants';

// components
import Page from './Page';

// test utilities
import { renderWithProviders } from '@test/utilities';

describe('<Page />', () => {
  it('should render its children', () => {
    renderWithProviders(
      <Page title="Services">
        <p>Some work</p>
      </Page>
    );

    expect(screen.getByText('Some work')).toBeInTheDocument();
  });

  it('should render a navigation with every menu item', () => {
    renderWithProviders(
      <Page title="Services">
        <p>Some work</p>
      </Page>
    );

    MENU_ITEMS.forEach(({ title }) => expect(screen.getByRole('link', { name: title })).toBeInTheDocument());
  });

  it('should render the footer', () => {
    renderWithProviders(
      <Page title="Services">
        <p>Some work</p>
      </Page>
    );

    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });
});
