import { describe, expect, it } from 'vitest';

// types
import type { StructuredDataNode } from '@/platform/types';

// utilities
import createStructuredData from './createStructuredData';

const findNode = (graph: StructuredDataNode, type: string): StructuredDataNode | undefined =>
  (graph['@graph'] as StructuredDataNode[]).find((node) => node['@type'] === type);

describe('createStructuredData()', () => {
  const page = { canonicalUrl: 'https://element43.xyz/about/', description: 'About.', title: 'About' };

  it('should always describe the company and the site', () => {
    const graph = createStructuredData(page);

    expect(graph['@context']).toBe('https://schema.org');
    expect(findNode(graph, 'ProfessionalService')).toMatchObject({ legalName: 'Element 43 Consulting Limited' });
    expect(findNode(graph, 'WebSite')).toBeDefined();
  });

  it('should point the company and the site at each other by a stable id', () => {
    const graph = createStructuredData(page);
    const organisation = findNode(graph, 'ProfessionalService');

    expect(findNode(graph, 'WebSite')?.publisher).toEqual({ '@id': organisation?.['@id'] });
  });

  it('should give the home page no breadcrumb', () => {
    const graph = createStructuredData({
      canonicalUrl: 'https://element43.xyz/',
      description: 'x',
      title: 'Element 43',
    });

    expect(findNode(graph, 'BreadcrumbList')).toBeUndefined();
    expect(findNode(graph, 'WebPage')).not.toHaveProperty('breadcrumb');
  });

  it('should trail a sub-page back to the home page', () => {
    const breadcrumb = findNode(createStructuredData(page), 'BreadcrumbList');

    expect(breadcrumb?.itemListElement).toEqual([
      { '@type': 'ListItem', item: 'https://element43.xyz/', name: 'Element 43', position: 1 },
      { '@type': 'ListItem', item: 'https://element43.xyz/about/', name: 'About', position: 2 },
    ]);
  });

  it('should narrow the page type when the page asks for one', () => {
    const graph = createStructuredData({ ...page, pageType: 'ContactPage' });

    expect(findNode(graph, 'ContactPage')).toBeDefined();
    expect(findNode(graph, 'WebPage')).toBeUndefined();
  });

  it("should carry the page's own nodes", () => {
    const graph = createStructuredData({ ...page, nodes: [{ '@type': 'Person', name: 'Someone' }] });

    expect(findNode(graph, 'Person')).toMatchObject({ name: 'Someone' });
  });
});
