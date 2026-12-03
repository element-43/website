// types
import type { StructuredDataNode } from '@/platform/types';

interface Options {
  canonicalUrl: string;
  description: string;
  /** Nodes the page itself contributes, such as the people on the team page. */
  nodes?: StructuredDataNode[];
  /** The Schema.org type of the page, where something narrower than `WebPage` is true. */
  pageType?: string;
  title: string;
}

export default Options;
