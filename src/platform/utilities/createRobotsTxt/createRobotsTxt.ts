// constants
import { SITE_URL } from '@/platform/constants';

/**
 * The crawlers named individually. A `*` rule already allows them, but an assistant's crawler is the one
 * that most often gets blocked by an over-eager default somewhere, and `Google-Extended` governs whether the
 * site may be used to ground an AI answer at all. Saying so explicitly is the point.
 */
const AI_USER_AGENTS = [
  'Applebot-Extended',
  'ClaudeBot',
  'GPTBot',
  'Google-Extended',
  'OAI-SearchBot',
  'PerplexityBot',
];

/**
 * Builds the robots.txt the build writes to `dist`.
 * @returns {string} the contents of robots.txt.
 */
const createRobotsTxt = (): string =>
  [
    'User-agent: *',
    'Allow: /',
    '',
    ...AI_USER_AGENTS.flatMap((userAgent) => [`User-agent: ${userAgent}`, 'Allow: /', '']),
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n');

export default createRobotsTxt;
