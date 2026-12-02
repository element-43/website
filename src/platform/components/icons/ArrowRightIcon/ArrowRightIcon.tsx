import { type FC } from 'react';

// components
import Svg from '@/platform/components/Svg';

// types
import type { IconProps } from '@/platform/types';

const VIEW_BOX = '0 0 24 24';
const PATH = 'M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z';

const ArrowRightIcon: FC<IconProps> = ({ className, color, hoverColor, size }) => (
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

export default ArrowRightIcon;
