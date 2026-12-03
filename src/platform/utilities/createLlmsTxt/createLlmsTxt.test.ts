import { describe, expect, it } from 'vitest';

// constants
import { CLIENTS, COMPANY, SERVICES } from '@/content/constants';

// utilities
import createLlmsTxt from './createLlmsTxt';

describe('createLlmsTxt()', () => {
  it('should open the way the convention expects: a heading, then a summary', () => {
    const [heading, blank, summary] = createLlmsTxt().split('\n');

    expect(heading).toBe(`# ${COMPANY.legalName}`);
    expect(blank).toBe('');
    expect(summary).toBe(`> ${COMPANY.tagline}`);
  });

  it('should link every page with its canonical URL', () => {
    const llms = createLlmsTxt();

    expect(llms).toContain('- [Element 43](https://element43.xyz/)');
    expect(llms).toContain('- [Services](https://element43.xyz/services/)');
    expect(llms).toContain('- [Contact](https://element43.xyz/contact/)');
  });

  it('should describe every service', () => {
    const llms = createLlmsTxt();

    SERVICES.forEach(({ description, title }) => {
      expect(llms).toContain(`### ${title}`);
      expect(llms).toContain(description);
    });
  });

  it('should carry the company number, which is the one checkable claim on the site', () => {
    expect(createLlmsTxt()).toContain(COMPANY.registrationNumber);
  });

  it('should name the clients it is allowed to name', () => {
    const llms = createLlmsTxt();

    CLIENTS.filter(({ anonymous }) => !anonymous).forEach(({ name }) => expect(llms).toContain(name));
  });
});
