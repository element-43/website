import { describe, expect, it } from 'vitest';

// utilities
import createAssetUrl from './createAssetUrl';

describe('createAssetUrl()', () => {
  it('should make a content path absolute', () => {
    expect(createAssetUrl('avatars/kieran_oneill.jpg')).toBe('https://element43.xyz/avatars/kieran_oneill.jpg');
  });

  it('should tolerate a leading slash rather than doubling it', () => {
    expect(createAssetUrl('/logos/mode.svg')).toBe('https://element43.xyz/logos/mode.svg');
  });
});
