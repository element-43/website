import type { HTMLAttributes, ReactNode } from 'react';

interface Props extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  heading?: string;
  /**
   * Which heading element the section's heading is. A section of a page sits directly under its `h1`, so
   * the default is 2, and the design's smaller scale is kept by `size` rather than by under-levelling it.
   */
  level?: 1 | 2 | 3 | 4 | 5;
  /** Which heading's styles the section's heading wears. */
  size?: 1 | 2 | 3 | 4 | 5;
}

export default Props;
