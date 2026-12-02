import { describe, expect, it } from 'vitest';

// utilities
import createCommands from './createCommands';
import resolveCommand from './resolveCommand';

describe('resolveCommand()', () => {
  const commands = createCommands();

  it('should resolve a command by name', () => {
    expect(resolveCommand(commands, '/help')?.name).toBe('/help');
  });

  it('should ignore surrounding whitespace and casing', () => {
    expect(resolveCommand(commands, '  /HELP  ')?.name).toBe('/help');
  });

  it('should resolve a command by alias', () => {
    expect(resolveCommand(commands, '/barrel roll')?.name).toBe('/roll');
  });

  it('should return null for an unknown command', () => {
    expect(resolveCommand(commands, '/sudo rm -rf')).toBeNull();
  });

  it('should include a command for every menu route', () => {
    expect(resolveCommand(commands, '/about')).not.toBeNull();
    expect(resolveCommand(commands, '/portfolio')).not.toBeNull();
    expect(resolveCommand(commands, '/contact')).not.toBeNull();
    expect(resolveCommand(commands, '/home')).not.toBeNull();
  });
});
