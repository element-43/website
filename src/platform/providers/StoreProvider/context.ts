import { createContext } from 'react';

// types
import type { Store } from '@/types/store';

const context = createContext<Store | null>(null);

export default context;
