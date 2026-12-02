import { type FC } from 'react';

// components
import Svg from '@/platform/components/Svg';

// types
import type { IconProps } from '@/platform/types';

const VIEW_BOX = '0 0 24 24';
const PATH =
  'M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z';

const ExternalLinkIcon: FC<IconProps> = ({ className, color, hoverColor, size }) => (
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

export default ExternalLinkIcon;
