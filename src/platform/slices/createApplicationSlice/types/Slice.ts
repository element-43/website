import type { Logger } from '@/platform/types';

interface Slice {
  // state
  environment: string | null;
  logger: Logger;
  version: string | null;
}

export default Slice;
