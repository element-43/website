import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

// constants
import { PROJECTS } from '@/content/constants';

// pages
import Portfolio from './Portfolio';

// test utilities
import { renderWithProviders } from '@/test-utilities';

describe('<Portfolio />', () => {
  it('should render a card for every project in the JSON data', () => {
    renderWithProviders(<Portfolio />, { initialEntries: ['/portfolio'] });

    PROJECTS.forEach(({ title }) => expect(screen.getByRole('heading', { level: 4, name: title })).toBeInTheDocument());
  });

  it('should split the projects into featured and the rest', () => {
    renderWithProviders(<Portfolio />, { initialEntries: ['/portfolio'] });

    expect(screen.getByRole('heading', { name: 'Featured' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Also built' })).toBeInTheDocument();
  });

  it('should open project links in a new tab, safely', () => {
    renderWithProviders(<Portfolio />, { initialEntries: ['/portfolio'] });

    screen.getAllByRole('link', { name: /Source/ }).forEach((link) => {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });
  });
});
