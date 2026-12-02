import { afterEach, describe, expect, it, vi } from 'vitest';

// enums
import { LogLevelEnum } from '@/platform/enums';

// utilities
import createLogger from './createLogger';

describe('createLogger()', () => {
  afterEach(() => vi.restoreAllMocks());

  it('should only emit at or above the configured level', () => {
    const debug = vi.spyOn(console, 'debug').mockImplementation(() => undefined);
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const logger = createLogger(LogLevelEnum.Warn);

    logger.debug('nope');
    logger.warn('yep');

    expect(debug).not.toHaveBeenCalled();
    expect(warn).toHaveBeenCalled();
  });

  it('should emit everything at debug level', () => {
    const debug = vi.spyOn(console, 'debug').mockImplementation(() => undefined);
    const logger = createLogger(LogLevelEnum.Debug);

    logger.debug('yep');

    expect(debug).toHaveBeenCalled();
  });

  it('should emit nothing when silenced', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const logger = createLogger(LogLevelEnum.Silent);

    logger.error('nope');

    expect(error).not.toHaveBeenCalled();
  });

  it('should default to errors only', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const logger = createLogger();

    logger.error('yep');
    logger.warn('nope');

    expect(error).toHaveBeenCalled();
    expect(warn).not.toHaveBeenCalled();
  });
});
