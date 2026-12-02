import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

// constants
import { ENGAGEMENTS, SERVICES } from '@/content/constants';

// pages
import Services from './Services';

// test utilities
import { renderWithProviders } from '@test/utilities';

describe('<Services />', () => {
  it('should render a card for every service in the JSON data', () => {
    renderWithProviders(<Services />, { initialEntries: ['/services'] });

    SERVICES.forEach(({ title }) => expect(screen.getByRole('heading', { level: 4, name: title })).toBeInTheDocument());
  });

  it('should render a card for every engagement', () => {
    renderWithProviders(<Services />, { initialEntries: ['/services'] });

    ENGAGEMENTS.forEach(({ title }) =>
      expect(screen.getByRole('heading', { level: 4, name: title })).toBeInTheDocument()
    );
  });

  it('should list the outcomes of each service', () => {
    renderWithProviders(<Services />, { initialEntries: ['/services'] });

    SERVICES.flatMap(({ outcomes }) => outcomes).forEach((outcome) =>
      expect(screen.getByText(outcome)).toBeInTheDocument()
    );
  });
});
