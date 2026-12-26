import type { GameEntities } from '@/game/entities';

const NO_STEERING = { x: 0, y: 0 };

/** Where the pad steers the submarine: nowhere without gasoline. */
export const getSteering = ({ direction, gasoline }: GameEntities) =>
  gasoline > 0 ? direction : NO_STEERING;
