import { describe, expect, it } from 'vitest';

// constants
import { CLIENTS, COMPANY, ENGAGEMENTS, PRINCIPLES, SERVICES, TEAM } from './index';

describe('content/constants', () => {
  it('should load the company from its JSON file', () => {
    expect(COMPANY.legalName).toBe('Element 43 Consulting Limited');
    expect(COMPANY.email).toMatch(/@/);
    expect(COMPANY.intro.length).toBeGreaterThan(0);
  });

  it('should load every collection', () => {
    expect(SERVICES.length).toBeGreaterThan(0);
    expect(TEAM.length).toBeGreaterThan(0);
    expect(ENGAGEMENTS.length).toBeGreaterThan(0);
    expect(PRINCIPLES.length).toBeGreaterThan(0);
  });

  it('should give every service a unique id, a summary and at least one outcome', () => {
    const ids = SERVICES.map(({ id }) => id);

    expect(new Set(ids).size).toBe(ids.length);

    SERVICES.forEach(({ outcomes, summary }) => {
      expect(summary).not.toHaveLength(0);
      expect(outcomes.length).toBeGreaterThan(0);
    });
  });

  it('should give every team member a role and at least one skill group', () => {
    TEAM.forEach(({ role, skills }) => {
      expect(role).not.toHaveLength(0);
      expect(skills.length).toBeGreaterThan(0);
    });
  });

  it('should give every team member a preferred OS, which is not optional', () => {
    TEAM.forEach(({ preferredOs }) => expect(preferredOs).not.toHaveLength(0));
  });

  it('should point every social link at an absolute URL', () => {
    [COMPANY, ...TEAM].forEach(({ social: { gitHub, linkedIn } }) =>
      [gitHub, linkedIn].forEach((url) => expect(url).toMatch(/^https:\/\//))
    );
  });

  it('should hold no reference to X', () => {
    const everything = JSON.stringify([CLIENTS, COMPANY, ENGAGEMENTS, PRINCIPLES, SERVICES, TEAM]);

    expect(everything).not.toMatch(/x\.com|twitter/i);
  });

  it('should give every client a unique id and a sector', () => {
    const ids = CLIENTS.map(({ id }) => id);

    expect(new Set(ids).size).toBe(ids.length);

    CLIENTS.forEach(({ sector }) => expect(sector).not.toHaveLength(0));
  });
});
