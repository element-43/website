import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

// components
import Page from './Page';

// test utilities
import { renderWithProviders } from '@/test-utilities';

describe('<Page />', () => {
  it('should render its children', () => {
    renderWithProviders(
      <Page title="Portfolio">
        <p>Some work</p>
      </Page>
    );

    expect(screen.getByText('Some work')).toBeInTheDocument();
  });

  it('should render a navigation with every menu item', () => {
    renderWithProviders(
      <Page title="Portfolio">
        <p>Some work</p>
      </Page>
    );

    expect(screen.getByRole('link', { name: 'About' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Portfolio' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Contact' })).toBeInTheDocument();
  });

  it('should render the footer', () => {
    renderWithProviders(
      <Page title="Portfolio">
        <p>Some work</p>
      </Page>
    );

    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });
});
