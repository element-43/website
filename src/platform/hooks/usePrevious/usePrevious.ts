import { useState } from 'react';

/**
 * Holds on to the value from before the last change, used to decide which direction an animation should run.
 * Adjusts state during render rather than in an effect, so the previous value is available immediately.
 * @param {unknown} value - the value to remember.
 * @returns {unknown} the value from before the last change, or undefined until it changes once.
 */
const usePrevious = <Value>(value: Value): Value | undefined => {
  const [current, setCurrent] = useState<Value>(value);
  const [previous, setPrevious] = useState<Value | undefined>(undefined);

  if (value !== current) {
    setPrevious(current);
    setCurrent(value);
  }

  return previous;
};

export default usePrevious;
