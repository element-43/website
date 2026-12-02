// types
import type { Command } from '@/easter-eggs/components/Terminal/types';

/**
 * Finds the command matching an input, by name or alias.
 * @param {Command[]} commands - the command table.
 * @param {string} input - the raw input, which is trimmed and lower-cased before matching.
 * @returns {Command | null} the matching command, or null when there is none.
 */
const resolveCommand = (commands: Command[], input: string): Command | null => {
  const normalised = input.trim().toLowerCase();

  return commands.find(({ aliases, name }) => name === normalised || (aliases ?? []).includes(normalised)) ?? null;
};

export default resolveCommand;
