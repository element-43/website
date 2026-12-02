// enums
import { AppRouteEnum } from '@/platform/enums';

// types
import type { MenuItem } from '@/platform/types';

const MENU_ITEMS: MenuItem[] = [
  {
    route: AppRouteEnum.About,
    title: 'About',
  },
  {
    route: AppRouteEnum.Portfolio,
    title: 'Portfolio',
  },
  {
    route: AppRouteEnum.Contact,
    title: 'Contact',
  },
];

export default MENU_ITEMS;
