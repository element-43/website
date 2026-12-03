import type { HTMLAttributes, ReactNode } from 'react';

interface Props extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
  /**
   * Which heading element to render. It is the document's outline, so it follows what the heading means on
   * the page, never how large it should look.
   */
  level?: 1 | 2 | 3 | 4 | 5;
  /**
   * Which heading's styles to wear, where that differs from `level`. The two come apart because the outline
   * a crawler reads and the scale the design wants are not always the same heading.
   */
  size?: 1 | 2 | 3 | 4 | 5;
}

export default Props;
