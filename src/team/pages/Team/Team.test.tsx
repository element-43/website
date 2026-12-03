import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

// constants
import { TEAM } from '@/content/constants';

// pages
import Team from './Team';

// test utilities
import { renderWithProviders } from '@test/utilities';

describe('<Team />', () => {
  it('should render a card for every member', () => {
    renderWithProviders(<Team />, { initialEntries: ['/team'] });

    TEAM.forEach(({ name, role }) => {
      expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument();
      expect(screen.getByText(role)).toBeInTheDocument();
    });
  });

  it("should list every one of a member's skill groups", () => {
    renderWithProviders(<Team />, { initialEntries: ['/team'] });

    TEAM.flatMap(({ skills }) => skills).forEach(({ items, title }) => {
      expect(screen.getByRole('heading', { level: 4, name: title })).toBeInTheDocument();
      // `getAllByText`, because a skill may legitimately belong to more than one group.
      items.forEach((item) => expect(screen.getAllByText(item).length).toBeGreaterThan(0));
    });
  });

  it("should show every member's preferred OS", () => {
    renderWithProviders(<Team />, { initialEntries: ['/team'] });

    TEAM.forEach(({ preferredOs }) => expect(screen.getByText(preferredOs)).toBeInTheDocument());
  });

  it('should show the optional details when a member has them', () => {
    renderWithProviders(<Team />, { initialEntries: ['/team'] });

    TEAM.filter(({ focus }) => focus).forEach(({ focus }) => expect(screen.getByText(focus!)).toBeInTheDocument());
    TEAM.filter(({ freeTime }) => freeTime).forEach(({ freeTime }) =>
      expect(screen.getByText(freeTime!)).toBeInTheDocument()
    );
  });

  it('should render a photo for every member', () => {
    renderWithProviders(<Team />, { initialEntries: ['/team'] });

    TEAM.forEach(({ name }) => expect(screen.getByRole('img', { name })).toBeInTheDocument());
  });
});
