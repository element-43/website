// enums
import { LogLevelEnum } from '@/platform/enums';

// types
import type { Logger } from '@/platform/types';

const noop = (): void => undefined;

/**
 * Creates a logger that only emits messages at, or above, the supplied level.
 * @param {LogLevelEnum} level - the minimum level to emit, defaults to `LogLevelEnum.Error`.
 * @returns {Logger} a logger.
 */
const createLogger = (level: LogLevelEnum = LogLevelEnum.Error): Logger => {
  const enabled = (minimumLevel: LogLevelEnum): boolean => {
    const order: LogLevelEnum[] = [
      LogLevelEnum.Debug,
      LogLevelEnum.Info,
      LogLevelEnum.Warn,
      LogLevelEnum.Error,
      LogLevelEnum.Silent,
    ];

    return order.indexOf(minimumLevel) >= order.indexOf(level) && level !== LogLevelEnum.Silent;
  };

  return {
    debug: enabled(LogLevelEnum.Debug) ? console.debug.bind(console, '[debug]') : noop,
    error: enabled(LogLevelEnum.Error) ? console.error.bind(console, '[error]') : noop,
    info: enabled(LogLevelEnum.Info) ? console.info.bind(console, '[info]') : noop,
    warn: enabled(LogLevelEnum.Warn) ? console.warn.bind(console, '[warn]') : noop,
  };
};

export default createLogger;
