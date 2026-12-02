// enums
import { AppRouteEnum } from '@/platform/enums';

// types
import type { MenuItem } from '@/platform/types';

const MENU_ITEMS: MenuItem[] = [
  {
    route: AppRouteEnum.Services,
    title: 'Services',
  },
  {
    route: AppRouteEnum.Clients,
    title: 'Clients',
  },
  {
    route: AppRouteEnum.About,
    title: 'About',
  },
  {
    route: AppRouteEnum.Team,
    title: 'Team',
  },
  {
    route: AppRouteEnum.Contact,
    title: 'Contact',
  },
];

export default MENU_ITEMS;
