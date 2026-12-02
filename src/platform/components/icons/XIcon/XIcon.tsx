import { type FC } from 'react';

// components
import Svg from '@/platform/components/Svg';

// types
import type { IconProps } from '@/platform/types';

const VIEW_BOX = '0 0 24 24';
const PATH =
  'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z';

const XIcon: FC<IconProps> = ({ className, color, hoverColor, size }) => (
  <Svg
    className={className}
    color={color}
    hoverColor={hoverColor}
    size={size}
    viewBox={VIEW_BOX}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d={PATH} />
  </Svg>
);

export default XIcon;
