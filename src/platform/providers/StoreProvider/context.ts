import { createContext } from 'react';

// types
import type { Store } from '@/platform/types';

const context = createContext<Store | null>(null);

export default context;
