import { describe, expect, it, vi } from 'vitest';

// types
import type * as ContentConstants from '@/content/constants';

// The content data has no anonymous client today, and the rule matters far too much to go untested until it
// does. `llms.txt` is a single file an assistant reads whole, so a leak here is worse than one on a page.
vi.mock('@/content/constants', async (importOriginal) => {
  const actual = await importOriginal<typeof ContentConstants>();

  return {
    ...actual,
    CLIENTS: [
      {
        anonymous: true,
        delivered: 'A pricing engine.',
        description: 'A household name in parcel delivery.',
        id: 'secret-co',
        name: 'Secret Co',
        sector: 'Logistics',
        url: 'https://secret.example',
      },
    ],
  };
});

describe('createLlmsTxt() with an anonymous client', () => {
  it('should withhold the name, the description and the link, and keep the sector and the work', async () => {
    const createLlmsTxt = (await import('./createLlmsTxt')).default;
    const llms = createLlmsTxt();

    expect(llms).not.toContain('Secret Co');
    expect(llms).not.toContain('A household name in parcel delivery.');
    expect(llms).not.toContain('secret.example');

    expect(llms).toContain('A client in logistics');
    expect(llms).toContain('A pricing engine.');
  });
});
