// constants
import { MENU_ITEMS } from '@/platform/constants';

// enums
import { AppRouteEnum } from '@/platform/enums';

// types
import type { Command } from '@/easter-eggs/components/Terminal/types';

/**
 * Builds the command table. Every route in the menu gets a command for free, so adding a page to the menu
 * adds it to the terminal too.
 * @returns {Command[]} the available commands, in the order they are listed by `/help`.
 */
const createCommands = (): Command[] => [
  {
    description: 'List the things you can type in here.',
    handler: ({ print }) =>
      print(
        'Available commands:',
        ...createCommands().map(({ description, name }) => `  ${name.padEnd(14)} ${description}`)
      ),
    name: '/help',
  },
  {
    description: 'Go home.',
    handler: ({ closeTerminal, navigate }) => {
      navigate(AppRouteEnum.Home);
      closeTerminal();
    },
    name: '/home',
  },
  ...MENU_ITEMS.map<Command>(({ route, title }) => ({
    description: `Go to the ${title.toLowerCase()} page.`,
    handler: ({ closeTerminal, navigate }) => {
      navigate(route);
      closeTerminal();
    },
    name: route,
  })),
  {
    description: 'Play a round of asteroids.',
    handler: ({ openAsteroids }) => openAsteroids(),
    name: '/asteroids',
  },
  {
    aliases: ['/barrel roll'],
    description: 'Do a barrel roll.',
    handler: ({ setBarrelRolling }) => setBarrelRolling(true),
    name: '/roll',
  },
  {
    description: 'Clear the output.',
    handler: ({ reset }) => reset(),
    name: '/clear',
  },
  {
    description: 'Close the terminal.',
    handler: ({ closeTerminal }) => closeTerminal(),
    name: '/close',
  },
];

export default createCommands;
