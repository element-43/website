import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

// components
import MobileHeader from './MobileHeader';

// constants
import { MENU_ITEMS } from '@/platform/constants';

// test utilities
import { renderWithProviders } from '@test/utilities';

const curtainOf = (container: HTMLElement) => container.querySelector('div[aria-hidden="true"]')!;
const tilesOf = (container: HTMLElement) => [...curtainOf(container).querySelectorAll('span')];

describe('<MobileHeader />', () => {
  it('should cover the page with a grid of tiles rather than one block', () => {
    const { container } = renderWithProviders(<MobileHeader />);

    expect(tilesOf(container).length).toBeGreaterThan(1);
  });

  it('should keep the curtain out of the accessibility tree', () => {
    const { container } = renderWithProviders(<MobileHeader />);

    expect(curtainOf(container)).toHaveAttribute('aria-hidden', 'true');
    tilesOf(container).forEach((tile) => expect(tile).toBeEmptyDOMElement());
  });

  it('should lay the tiles out across the whole overlay', () => {
    const { container } = renderWithProviders(<MobileHeader />);
    const corners = tilesOf(container).map((tile) => {
      const { left, top } = window.getComputedStyle(tile);

      return `${left},${top}`;
    });

    // Every tile sits somewhere different, so the grid covers rather than stacks.
    expect(new Set(corners).size).toBe(corners.length);
  });

  it('should give each tile its own timing, so the curtain assembles rather than appearing at once', async () => {
    const user = userEvent.setup();
    const { container } = renderWithProviders(<MobileHeader />);

    await user.click(screen.getByRole('button', { name: 'Open menu' }));

    // One generated class per distinct delay. jsdom will not expand the `animation` shorthand, so the class
    // names are the readable proof that the delays differ; `createTiles` covers the ordering itself.
    expect(new Set(tilesOf(container).map(({ className }) => className)).size).toBeGreaterThan(1);
  });

  it('should reveal the overlay on open and hide it again on close', async () => {
    const user = userEvent.setup();
    const { container } = renderWithProviders(<MobileHeader />);
    const overlay = curtainOf(container).parentElement!;

    expect(window.getComputedStyle(overlay).display).toBe('none');

    await user.click(screen.getByRole('button', { name: 'Open menu' }));

    expect(window.getComputedStyle(overlay).display).toBe('flex');
    expect(window.getComputedStyle(overlay).pointerEvents).toBe('auto');

    await user.click(screen.getByRole('button', { name: 'Close menu' }));

    // The curtain still covers the viewport while it comes apart, so it must stop catching clicks.
    expect(window.getComputedStyle(overlay).pointerEvents).toBe('none');
  });

  it('should cover the page without relying on the animation landing', async () => {
    const user = userEvent.setup();
    const { container } = renderWithProviders(<MobileHeader />);

    await user.click(screen.getByRole('button', { name: 'Open menu' }));

    // Nothing animates here, so these are the declared values. A tile left at 0 would be a hole in the
    // curtain that never closes.
    tilesOf(container).forEach((tile) => expect(window.getComputedStyle(tile).opacity).toBe('1'));
  });

  it('should settle every tile on one colour, so the open menu is not a patchwork', async () => {
    const user = userEvent.setup();
    const { container } = renderWithProviders(<MobileHeader />);

    await user.click(screen.getByRole('button', { name: 'Open menu' }));

    // The shades belong to the animation, which jsdom does not run, so what is left is where a tile ends up.
    const colours = new Set(tilesOf(container).map((tile) => window.getComputedStyle(tile).backgroundColor));

    expect(colours.size).toBe(1);
  });

  it('should back the curtain with the brand colour once open, so a missing tile cannot show a hole', async () => {
    const user = userEvent.setup();
    const { container } = renderWithProviders(<MobileHeader />);

    // jsdom reports a transparent background as rgba(0, 0, 0, 0).
    const transparent = ['transparent', 'rgba(0, 0, 0, 0)'];

    expect(transparent).toContain(window.getComputedStyle(curtainOf(container)).backgroundColor);

    await user.click(screen.getByRole('button', { name: 'Open menu' }));

    expect(transparent).not.toContain(window.getComputedStyle(curtainOf(container)).backgroundColor);
  });

  it('should clear every tile once closed', async () => {
    const user = userEvent.setup();
    const { container } = renderWithProviders(<MobileHeader />);

    await user.click(screen.getByRole('button', { name: 'Open menu' }));
    await user.click(screen.getByRole('button', { name: 'Close menu' }));

    tilesOf(container).forEach((tile) => expect(window.getComputedStyle(tile).opacity).toBe('0'));
  });

  it('should render a link for every menu item once opened', async () => {
    const user = userEvent.setup();

    renderWithProviders(<MobileHeader />);

    // Closed, the menu is display: none, so its links are not in the accessibility tree at all.
    expect(screen.queryByRole('link', { name: MENU_ITEMS[0]?.title })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Open menu' }));

    MENU_ITEMS.forEach(({ route, title }) =>
      expect(screen.getByRole('link', { name: title })).toHaveAttribute('href', route)
    );
  });
});
