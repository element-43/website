import type { MouseEventHandler, ReactNode } from 'react';

import type Variant from './Variant';

interface Props {
  children: ReactNode;
  className?: string;
  /**
   * An external URL. Renders an `<a>`.
   */
  href?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
  target?: string;
  /**
   * An internal route. Renders a router `<Link>`.
   */
  to?: string;
  type?: 'button' | 'reset' | 'submit';
  variant?: Variant;
}

export default Props;
