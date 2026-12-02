import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

// constants
import { CLIENTS } from '@/content/constants';

// pages
import Clients from './Clients';

// test utilities
import { renderWithProviders } from '@test/utilities';

describe('<Clients />', () => {
  it('should render a card for every client in the JSON data', () => {
    renderWithProviders(<Clients />, { initialEntries: ['/clients'] });

    CLIENTS.filter(({ anonymous }) => !anonymous).forEach(({ name }) =>
      expect(screen.getByRole('heading', { level: 4, name })).toBeInTheDocument()
    );
  });

  it('should show what was built for each one', () => {
    renderWithProviders(<Clients />, { initialEntries: ['/clients'] });

    CLIENTS.forEach(({ delivered }) => expect(screen.getByText(delivered)).toBeInTheDocument());
  });

  it('should say who each named client is', () => {
    renderWithProviders(<Clients />, { initialEntries: ['/clients'] });

    CLIENTS.filter(({ anonymous, description }) => !anonymous && description).forEach(({ description }) =>
      expect(screen.getByText(description ?? '')).toBeInTheDocument()
    );
  });

  it('should render the clients as a list', () => {
    const { container } = renderWithProviders(<Clients />, { initialEntries: ['/clients'] });

    expect(container.querySelectorAll('ul > li')).toHaveLength(CLIENTS.length);
  });

  it('should never print the name of a client under NDA', () => {
    renderWithProviders(<Clients />, { initialEntries: ['/clients'] });

    CLIENTS.filter(({ anonymous }) => anonymous).forEach(({ name }) =>
      expect(screen.queryByText(name)).not.toBeInTheDocument()
    );
  });
});
