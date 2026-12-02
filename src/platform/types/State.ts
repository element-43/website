import type { Slice as ApplicationSlice } from '@/platform/slices/createApplicationSlice';
import type { Slice as EasterEggsSlice } from '@/easter-eggs/slices/createEasterEggsSlice';
import type { Slice as LayoutSlice } from '@/platform/slices/createLayoutSlice';

type State = ApplicationSlice & EasterEggsSlice & LayoutSlice;

export default State;
