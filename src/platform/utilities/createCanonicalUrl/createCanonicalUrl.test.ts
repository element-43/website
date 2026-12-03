import { describe, expect, it } from 'vitest';

// utilities
import createCanonicalUrl from './createCanonicalUrl';

describe('createCanonicalUrl()', () => {
  it('should give the home page the bare origin', () => {
    expect(createCanonicalUrl('/')).toBe('https://element43.xyz/');
  });

  it('should point a route at the directory GitHub Pages serves it from', () => {
    expect(createCanonicalUrl('/about')).toBe('https://element43.xyz/about/');
  });

  it('should not double a trailing slash the router already supplied', () => {
    expect(createCanonicalUrl('/about/')).toBe('https://element43.xyz/about/');
  });

  it('should be stable however the route is written', () => {
    expect(createCanonicalUrl('/services')).toBe(createCanonicalUrl('/services/'));
  });
});
