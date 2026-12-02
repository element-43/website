// enums
import { LogLevelEnum } from '@/platform/enums';

// types
import type { Logger } from '@/platform/types';

// utilities
import createLogger from '@/platform/utilities/createLogger';

/**
 * A silent logger, so tests do not shout into the reporter.
 */
const createTestLogger = (): Logger => createLogger(LogLevelEnum.Silent);

export default createTestLogger;
