// types
import type { Logger } from '@/platform/types';

interface Props {
  /**
   * The path to render, when the app is being pre-rendered. Left out in the browser, where the router
   * reads the location itself.
   */
  location?: string;
  logger: Logger;
}

export default Props;
