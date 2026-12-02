import { type FC } from 'react';

// contexts
import context from './context';

// types
import type { Props } from './types';

const StoreProvider: FC<Props> = ({ children, store }) => <context.Provider value={store}>{children}</context.Provider>;

export default StoreProvider;
