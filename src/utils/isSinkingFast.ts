import type { GameEntities } from '@/game/entities';

const FAST_SINK_DELAY = 1000; // ms

/** True once the submarine has been out of gasoline, with no released air pushing it, for a second. */
export const isSinkingFast = ({ gasoline, emptyTankTime }: GameEntities) =>
  gasoline <= 0 && emptyTankTime >= FAST_SINK_DELAY;
