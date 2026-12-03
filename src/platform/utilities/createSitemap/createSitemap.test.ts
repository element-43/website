import { describe, expect, it } from 'vitest';

// utilities
import createSitemap from './createSitemap';

describe('createSitemap()', () => {
  it('should list every route as a canonical URL', () => {
    const sitemap = createSitemap(['/', '/about']);

    expect(sitemap).toContain('<loc>https://element43.xyz/</loc>');
    expect(sitemap).toContain('<loc>https://element43.xyz/about/</loc>');
  });

  it('should declare itself as a sitemap', () => {
    const sitemap = createSitemap(['/']);

    expect(sitemap.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
    expect(sitemap).toContain('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"');
  });

  it('should not list a route twice when two spellings collapse to one URL', () => {
    expect(createSitemap(['/about', '/about/']).match(/<loc>/g)).toHaveLength(1);
  });
});
