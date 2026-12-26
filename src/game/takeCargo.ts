import { mapResources } from '@/constants/resources';
import type { GameEntities } from './entities';

/** Empties the boat's hold and returns what was in it. */
export function takeCargo({ boat }: GameEntities) {
  const cargo = boat.trunk;

  boat.trunk = mapResources(() => 0);

  return cargo;
}
