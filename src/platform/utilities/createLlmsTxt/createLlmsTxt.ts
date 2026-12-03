// constants
import { MENU_ITEMS, SITE_NAME } from '@/platform/constants';
import { CLIENTS, COMPANY, ENGAGEMENTS, PRINCIPLES, SERVICES, TEAM } from '@/content/constants';

// enums
import { AppRouteEnum } from '@/platform/enums';

// utilities
import createCanonicalUrl from '@/platform/utilities/createCanonicalUrl';

/**
 * Builds `llms.txt`: the site, in Markdown, for an assistant that would rather read one file than crawl
 * seven pages. Generated from the same content data the pages are, so it cannot drift from what the site
 * actually says, and so an anonymous client stays anonymous here too.
 * @returns {string} the contents of llms.txt.
 */
const createLlmsTxt = (): string => {
  const pages = [{ route: AppRouteEnum.Home as string, title: SITE_NAME }, ...MENU_ITEMS];

  return [
    `# ${COMPANY.legalName}`,
    '',
    `> ${COMPANY.tagline}`,
    '',
    ...COMPANY.intro.flatMap((paragraph) => [paragraph, '']),
    `- Contact: ${COMPANY.email}`,
    `- Based in: ${COMPANY.location}`,
    `- Availability: ${COMPANY.availability}`,
    `- ${COMPANY.registration}, number ${COMPANY.registrationNumber}`,
    '',
    '## Pages',
    '',
    ...pages.map(({ route, title }) => `- [${title}](${createCanonicalUrl(route)})`),
    '',
    '## Services',
    '',
    ...SERVICES.flatMap(({ description, outcomes, title }) => [
      `### ${title}`,
      '',
      description,
      '',
      ...outcomes.map((outcome) => `- ${outcome}`),
      '',
    ]),
    '## Ways to work together',
    '',
    ...ENGAGEMENTS.map(
      ({ bestFor, description, duration, title }) => `- **${title}** (${duration}): ${description} Best for: ${bestFor}`
    ),
    '',
    '## Clients',
    '',
    // An anonymous client keeps their name, their description and their link to themselves, exactly as on
    // the clients page. Only the sector and the work are ours to talk about.
    ...CLIENTS.map(({ anonymous, delivered, description, name, sector, url }) =>
      anonymous
        ? `- **A client in ${sector.toLowerCase()}**, who we cannot name. What we built: ${delivered}`
        : `- **${name}**${url ? ` (${url})` : ''} — ${sector}. ${description ?? ''} What we built: ${delivered}`
    ),
    '',
    '## Team',
    '',
    ...TEAM.map(({ bio, name, role }) => `- **${name}**, ${role}. ${bio[0] ?? ''}`),
    '',
    '## How we work',
    '',
    ...PRINCIPLES.map((principle) => `- ${principle}`),
    '',
  ].join('\n');
};

export default createLlmsTxt;
