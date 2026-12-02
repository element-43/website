import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

// components
import ClientList from './ClientList';

// test utilities
import { renderWithProviders } from '@test/utilities';

// types
import type { Client } from '@/content/types';

const named: Client = {
  id: 'acme',
  name: 'Acme Logistics',
  sector: 'Logistics',
  summary: 'Replaced a spreadsheet with a routing API.',
  url: 'https://example.com',
};
const unnamed: Client = {
  anonymous: true,
  id: 'nda-fintech',
  name: 'A name we cannot print',
  sector: 'Fintech',
  summary: 'Payment reconciliation platform.',
};

describe('<ClientList />', () => {
  it('should treat a client without the anonymous flag as nameable', () => {
    renderWithProviders(<ClientList clients={[named]} />);

    expect(screen.getByText(/Acme Logistics/)).toBeInTheDocument();
    expect(screen.queryByText('Under NDA')).not.toBeInTheDocument();
  });

  it('should render a named client as a link to their site', () => {
    renderWithProviders(<ClientList clients={[named]} />);

    expect(screen.getByRole('link', { name: /Acme Logistics/ })).toHaveAttribute('href', 'https://example.com');
    expect(screen.getByText('Logistics')).toBeInTheDocument();
    expect(screen.getByText(named.summary)).toBeInTheDocument();
  });

  it('should never print the name of a client under NDA', () => {
    renderWithProviders(<ClientList clients={[unnamed]} />);

    expect(screen.queryByText(unnamed.name)).not.toBeInTheDocument();
    expect(screen.getByText('Under NDA')).toBeInTheDocument();
    expect(screen.getByText('Fintech')).toBeInTheDocument();
  });

  it('should render a named client without a URL as plain text', () => {
    const { url: _url, ...withoutUrl } = named;

    renderWithProviders(<ClientList clients={[withoutUrl]} />);

    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.getByText('Acme Logistics')).toBeInTheDocument();
  });

  it('should render nothing for an empty list', () => {
    const { container } = renderWithProviders(<ClientList clients={[]} />);

    expect(container.querySelectorAll('li')).toHaveLength(0);
  });
});
