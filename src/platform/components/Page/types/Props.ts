import type { ReactNode } from 'react';

// types
import type { StructuredDataNode } from '@/platform/types';

interface Props {
  children: ReactNode;
  description?: string;
  /** Keeps the page out of search results. For pages that exist but should never be a search result. */
  noIndex?: boolean;
  /** The Schema.org type of the page, where something narrower than `WebPage` is true. */
  pageType?: string;
  /** Structured-data nodes the page contributes beyond the company, the site and the breadcrumb. */
  structuredData?: StructuredDataNode[];
  title: string;
}

export default Props;
