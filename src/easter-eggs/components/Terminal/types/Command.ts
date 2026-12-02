import type CommandContext from './CommandContext';

interface Command {
  aliases?: string[];
  description: string;
  handler: (context: CommandContext) => void;
  name: string;
}

export default Command;
