import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  description?: string;
  /** Keeps the page out of search results. For pages that exist but should never be a search result. */
  noIndex?: boolean;
  title: string;
}

export default Props;
