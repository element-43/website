import type { HTMLAttributes, ReactNode } from 'react';

interface Props extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  heading?: string;
  level?: 1 | 2 | 3 | 4 | 5;
}

export default Props;
