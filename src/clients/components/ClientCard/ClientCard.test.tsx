import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

// components
import ClientCard from './ClientCard';

// test utilities
import { renderWithProviders } from '@test/utilities';

// types
import type { Client } from '@/content/types';

const named: Client = {
  delivered: 'Replaced a spreadsheet with a routing API.',
  description: 'A haulier moving pallets around the Midlands.',
  id: 'acme',
  logo: 'logos/acme.svg',
  name: 'Acme Logistics',
  sector: 'Logistics',
  url: 'https://example.com',
};

const renderInList = (client: Client) =>
  renderWithProviders(
    <ul>
      <ClientCard client={client} />
    </ul>
  );

describe('<ClientCard />', () => {
  it('should render as a list item, so a page of clients is a list', () => {
    const { container } = renderInList(named);

    expect(container.querySelector('li')).toBeInTheDocument();
  });

  it('should say who the client is and what we built for them', () => {
    renderInList(named);

    expect(screen.getByRole('heading', { level: 2, name: 'Acme Logistics' })).toBeInTheDocument();
    expect(screen.getByText('Logistics')).toBeInTheDocument();
    expect(screen.getByText(named.description!)).toBeInTheDocument();
    expect(screen.getByText('What we built')).toBeInTheDocument();
    expect(screen.getByText(named.delivered)).toBeInTheDocument();
  });

  it('should render the logo, kept decorative since the name is already the heading', () => {
    const { container } = renderInList(named);
    const logo = container.querySelector('img');

    expect(logo).toHaveAttribute('src', `${import.meta.env.BASE_URL}logos/acme.svg`);
    expect(logo).toHaveAttribute('alt', '');
  });

  it('should link out to the client safely', () => {
    renderInList(named);

    const link = screen.getByRole('link', { name: /Visit site/ });

    expect(link).toHaveAttribute('href', 'https://example.com');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('should sit a light logo on a dark plate, rather than recolouring it', () => {
    const { container } = renderInList({ ...named, logoBackground: 'dark' });
    const frame = container.querySelector('img')?.parentElement;

    expect(window.getComputedStyle(frame!).backgroundColor).toBe('rgb(0, 0, 0)');
  });

  it('should leave a logo that suits a light background on the card itself', () => {
    const { container } = renderInList(named);
    const frame = container.querySelector('img')?.parentElement;

    expect(window.getComputedStyle(frame!).backgroundColor).not.toBe('rgb(0, 0, 0)');
  });

  it('should render a client with no logo, rather than an empty frame', () => {
    const { logo: _logo, ...withoutLogo } = named;
    const { container } = renderInList(withoutLogo);

    expect(container.querySelector('img')).toBeNull();
    expect(screen.getByRole('heading', { level: 2, name: 'Acme Logistics' })).toBeInTheDocument();
  });

  it('should withhold everything identifying for a client under NDA', () => {
    const { container } = renderInList({ ...named, anonymous: true });

    expect(screen.queryByText('Acme Logistics')).not.toBeInTheDocument();
    // A description would identify them as surely as the name does.
    expect(screen.queryByText(named.description!)).not.toBeInTheDocument();
    expect(container.querySelector('img')).toBeNull();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('should still show the sector and the work for a client under NDA', () => {
    renderInList({ ...named, anonymous: true });

    expect(screen.getByRole('heading', { level: 2, name: 'Under NDA' })).toBeInTheDocument();
    expect(screen.getByText('Logistics')).toBeInTheDocument();
    expect(screen.getByText(named.delivered)).toBeInTheDocument();
  });
});
