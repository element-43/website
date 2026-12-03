import { describe, expect, it } from 'vitest';

// utilities
import splitHoistedTags from './splitHoistedTags';

describe('splitHoistedTags()', () => {
  it('should take the whole hoisted run off the front', () => {
    const { body, head } = splitHoistedTags(
      '<title>Element 43 - About</title><meta content="About." name="description"/><link href="/x" rel="canonical"/><div id="page">copy</div>'
    );

    expect(head).toBe(
      '<title>Element 43 - About</title><meta content="About." name="description"/><link href="/x" rel="canonical"/>'
    );
    expect(body).toBe('<div id="page">copy</div>');
  });

  it('should leave markup alone when nothing was hoisted', () => {
    expect(splitHoistedTags('<div>copy</div>')).toEqual({ body: '<div>copy</div>', head: '' });
  });

  it('should stop at the page markup, so a tag inside the page stays in the body', () => {
    const { body, head } = splitHoistedTags('<title>Element 43</title><main><link href="/y" rel="stylesheet"/></main>');

    expect(head).toBe('<title>Element 43</title>');
    expect(body).toBe('<main><link href="/y" rel="stylesheet"/></main>');
  });

  it('should not be confused by a greater-than inside an attribute-free title', () => {
    const { body, head } = splitHoistedTags('<title>Element 43 - &gt; game over</title><div>copy</div>');

    expect(head).toBe('<title>Element 43 - &gt; game over</title>');
    expect(body).toBe('<div>copy</div>');
  });

  it('should handle an empty render', () => {
    expect(splitHoistedTags('')).toEqual({ body: '', head: '' });
  });
});
