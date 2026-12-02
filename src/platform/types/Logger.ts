interface Logger {
  debug: (...message: unknown[]) => void;
  error: (...message: unknown[]) => void;
  info: (...message: unknown[]) => void;
  warn: (...message: unknown[]) => void;
}

export default Logger;
