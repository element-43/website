import { describe, expect, it } from 'vitest';

// utilities
import createRobotsTxt from './createRobotsTxt';

describe('createRobotsTxt()', () => {
  it('should allow every crawler', () => {
    expect(createRobotsTxt()).toContain('User-agent: *\nAllow: /');
  });

  it('should point at the sitemap with an absolute URL', () => {
    expect(createRobotsTxt()).toContain('Sitemap: https://element43.xyz/sitemap.xml');
  });

  it('should name the assistant crawlers, so none is left to a default', () => {
    const robots = createRobotsTxt();

    for (const userAgent of ['ClaudeBot', 'GPTBot', 'Google-Extended', 'OAI-SearchBot', 'PerplexityBot']) {
      expect(robots).toContain(`User-agent: ${userAgent}\nAllow: /`);
    }
  });
});
