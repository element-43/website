import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

// constants
import { TEAM } from '@/content/constants';

// pages
import About from './About';

// test utilities
import { renderWithProviders } from '@test/utilities';

describe('<About />', () => {
  it('should speak as the company rather than as a person', () => {
    renderWithProviders(<About />, { initialEntries: ['/about'] });

    expect(screen.getByRole('heading', { level: 1, name: /About Element 43/ })).toBeInTheDocument();
  });

  it('should point at the team page rather than listing the team itself', () => {
    renderWithProviders(<About />, { initialEntries: ['/about'] });

    expect(screen.getByRole('link', { name: 'team' })).toHaveAttribute('href', '/team');
    TEAM.forEach(({ name }) => expect(screen.queryByRole('heading', { name })).not.toBeInTheDocument());
  });
});
