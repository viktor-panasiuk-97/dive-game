import { createPressSoundHook } from '@engine/audio/hooks';

import { getSoundsLevel } from '@/store';

/** Returns `withClickSound(handler)`, which wraps a press handler so it plays the click sound first. */
export const useClickSound = createPressSoundHook('clickThud', getSoundsLevel);
