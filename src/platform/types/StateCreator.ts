import type { StateCreator as ZustandStateCreator } from 'zustand';

import type State from './State';

type StateCreator<Slice> = ZustandStateCreator<State, [], [], Slice>;

export default StateCreator;
