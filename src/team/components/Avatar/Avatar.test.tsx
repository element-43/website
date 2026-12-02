import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

// components
import Avatar from './Avatar';

describe('<Avatar />', () => {
  beforeEach(() => {
    // jsdom has no IntersectionObserver; without it the component reveals immediately.
    vi.stubGlobal('IntersectionObserver', undefined);
  });

  it('should render the photo with the given alternative text', () => {
    render(<Avatar alt="Kieran O'Neill" src="avatars/kieran_oneill.jpg" />);

    const image = screen.getByRole('img', { name: "Kieran O'Neill" });

    expect(image).toHaveAttribute('src', expect.stringContaining('avatars/kieran_oneill.jpg'));
  });

  it('should resolve the photo against the base URL, so a sub-path deploy still finds it', () => {
    render(<Avatar alt="Kieran O'Neill" src="avatars/kieran_oneill.jpg" />);

    expect(screen.getByRole('img', { name: "Kieran O'Neill" })).toHaveAttribute(
      'src',
      `${import.meta.env.BASE_URL}avatars/kieran_oneill.jpg`
    );
  });

  it('should cover the photo with tiles that are hidden from assistive technology', () => {
    const { container } = render(<Avatar alt="Kieran O'Neill" src="avatars/kieran_oneill.jpg" />);
    const tiles = container.querySelectorAll('span[aria-hidden="true"]');

    expect(tiles).toHaveLength(144);
    tiles.forEach((tile) => expect(tile).toBeEmptyDOMElement());
  });

  it('should uncover the photo without relying on the animation landing', () => {
    // No IntersectionObserver in jsdom, so the component reveals immediately; nothing animates either, so
    // these are the declared values.
    const { container } = render(<Avatar alt="Kieran O'Neill" src="avatars/kieran_oneill.jpg" />);

    [...container.querySelectorAll('span[aria-hidden="true"]')].forEach((tile) =>
      expect(window.getComputedStyle(tile).opacity).toBe('0')
    );
  });

  it('should give the photo its intrinsic size, so the card does not jump as it loads', () => {
    render(<Avatar alt="Kieran O'Neill" src="avatars/kieran_oneill.jpg" />);

    const image = screen.getByRole('img', { name: "Kieran O'Neill" });

    expect(image).toHaveAttribute('height');
    expect(image).toHaveAttribute('width');
  });
});
