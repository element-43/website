import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

// components
import Button from './Button';

// test utilities
import { renderWithProviders } from '@/test-utilities';

describe('<Button />', () => {
  it('should render a button by default', () => {
    renderWithProviders(<Button>Press me</Button>);

    expect(screen.getByRole('button', { name: 'Press me' })).toHaveAttribute('type', 'button');
  });

  it('should render a router link when given a route', () => {
    renderWithProviders(<Button to="/portfolio">See the work</Button>);

    expect(screen.getByRole('link', { name: 'See the work' })).toHaveAttribute('href', '/portfolio');
  });

  it('should render an anchor when given a URL', () => {
    renderWithProviders(
      <Button href="https://example.com" target="_blank">
        Off site
      </Button>
    );

    const link = screen.getByRole('link', { name: 'Off site' });

    expect(link).toHaveAttribute('href', 'https://example.com');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('should not set rel when the link stays in this tab', () => {
    renderWithProviders(<Button href="mailto:someone@example.com">Mail</Button>);

    expect(screen.getByRole('link', { name: 'Mail' })).not.toHaveAttribute('rel');
  });
});
