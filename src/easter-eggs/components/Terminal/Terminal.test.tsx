import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

// components
import Terminal from './Terminal';

// test utilities
import { renderWithProviders } from '@/test-utilities';

describe('<Terminal />', () => {
  it('should open on the backtick key', async () => {
    const user = userEvent.setup();

    renderWithProviders(<Terminal />);

    expect(screen.getByLabelText('Terminal input')).not.toBeVisible();

    // `userEvent` only maps the backtick to its real key code when referenced by name.
    await user.keyboard('[Backquote]');

    expect(screen.getByLabelText('Terminal input')).toBeVisible();
  });

  it('should list the commands on /help', async () => {
    const user = userEvent.setup();

    renderWithProviders(<Terminal />);

    // `userEvent` only maps the backtick to its real key code when referenced by name.
    await user.keyboard('[Backquote]');
    await user.type(screen.getByLabelText('Terminal input'), '/help{Enter}');

    expect(screen.getByText(/Available commands:/)).toBeInTheDocument();
    expect(screen.getByText(/\/asteroids/)).toBeInTheDocument();
  });

  it('should report an unknown command', async () => {
    const user = userEvent.setup();

    renderWithProviders(<Terminal />);

    // `userEvent` only maps the backtick to its real key code when referenced by name.
    await user.keyboard('[Backquote]');
    await user.type(screen.getByLabelText('Terminal input'), '/nope{Enter}');

    expect(screen.getByText(/command not found/)).toBeInTheDocument();
  });

  it('should clear the output on /clear', async () => {
    const user = userEvent.setup();

    renderWithProviders(<Terminal />);

    // `userEvent` only maps the backtick to its real key code when referenced by name.
    await user.keyboard('[Backquote]');
    await user.type(screen.getByLabelText('Terminal input'), '/nope{Enter}');

    expect(screen.getByText(/command not found/)).toBeInTheDocument();

    await user.type(screen.getByLabelText('Terminal input'), '/clear{Enter}');

    expect(screen.queryByText(/command not found/)).not.toBeInTheDocument();
  });

  it('should never let the backtick into the input', async () => {
    const user = userEvent.setup();

    renderWithProviders(<Terminal />);

    // `userEvent` only maps the backtick to its real key code when referenced by name.
    await user.keyboard('[Backquote]');

    const input = screen.getByLabelText('Terminal input');

    await user.type(input, 'a`b');

    // The backtick is dropped, but the keystrokes either side of it are not.
    expect(input).toHaveValue('ab');
  });
});
