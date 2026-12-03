import { describe, expect, it } from 'vitest';

// utilities
import createWebManifest from './createWebManifest';

describe('createWebManifest()', () => {
  it('should be valid JSON', () => {
    expect(() => {
      JSON.parse(createWebManifest());
    }).not.toThrow();
  });

  it('should name the company and the site', () => {
    const manifest = JSON.parse(createWebManifest()) as Record<string, unknown>;

    expect(manifest.name).toBe('Element 43 Consulting Limited');
    expect(manifest.short_name).toBe('Element 43');
  });

  it('should stay relative to the base, so it is valid off the production origin', () => {
    const manifest = JSON.parse(createWebManifest()) as Record<string, unknown>;

    expect(manifest.scope).toBe('/');
    expect(manifest.start_url).toBe('/');
  });

  it('should carry the brand purple as the theme colour', () => {
    const manifest = JSON.parse(createWebManifest()) as Record<string, unknown>;

    expect(manifest.theme_color).toBe('#673ab7');
  });

  it('should declare both icon sizes a browser asks for', () => {
    const manifest = JSON.parse(createWebManifest()) as { icons: { sizes: string }[] };

    expect(manifest.icons.map(({ sizes }) => sizes)).toEqual(['192x192', '512x512']);
  });
});
