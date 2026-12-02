import { describe, expect, it } from 'vitest';

// constants
import { ENGAGEMENTS, PRINCIPLES, PROFILE, PROJECTS, SERVICES, SKILL_GROUPS } from './index';

describe('content/constants', () => {
  it('should load the profile from its JSON file', () => {
    expect(PROFILE.company).toBe('Element 43 Consulting Limited');
    expect(PROFILE.email).toMatch(/@/);
    expect(PROFILE.intro.length).toBeGreaterThan(0);
  });

  it('should load every collection', () => {
    expect(SERVICES.length).toBeGreaterThan(0);
    expect(PROJECTS.length).toBeGreaterThan(0);
    expect(SKILL_GROUPS.length).toBeGreaterThan(0);
    expect(ENGAGEMENTS.length).toBeGreaterThan(0);
    expect(PRINCIPLES.length).toBeGreaterThan(0);
  });

  it('should give every project a unique id', () => {
    const ids = PROJECTS.map(({ id }) => id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it('should feature at least one project', () => {
    expect(PROJECTS.filter(({ featured }) => featured).length).toBeGreaterThan(0);
  });

  it('should point every project link at an absolute URL', () => {
    PROJECTS.flatMap(({ links }) => links).forEach(({ url }) => expect(url).toMatch(/^https:\/\//));
  });
});
