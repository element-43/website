import type { StoreApi } from 'zustand';

import type State from './State';

type Store = StoreApi<State>;

export default Store;
