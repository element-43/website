import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

// constants
import { TEAM } from '@/content/constants';

// pages
import About from './About';

// test utilities
import { renderWithProviders } from '@test/utilities';

describe('<About />', () => {
  it('should render a team section with every member', () => {
    renderWithProviders(<About />, { initialEntries: ['/about'] });

    expect(screen.getByRole('heading', { name: 'Team' })).toBeInTheDocument();

    TEAM.forEach(({ name, role }) => {
      expect(screen.getByRole('heading', { level: 4, name })).toBeInTheDocument();
      expect(screen.getByText(role)).toBeInTheDocument();
    });
  });

  it("should list every one of a member's skill groups", () => {
    renderWithProviders(<About />, { initialEntries: ['/about'] });

    TEAM.flatMap(({ skills }) => skills).forEach(({ items, title }) => {
      expect(screen.getByRole('heading', { level: 5, name: title })).toBeInTheDocument();
      items.forEach((item) => expect(screen.getByText(item)).toBeInTheDocument());
    });
  });

  it('should speak as the company rather than as a person', () => {
    renderWithProviders(<About />, { initialEntries: ['/about'] });

    expect(screen.getByRole('heading', { level: 1, name: /About Element 43/ })).toBeInTheDocument();
  });
});
