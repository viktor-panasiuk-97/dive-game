import { CELL_SIZE, SUBMARINE_SIZE, type GameEntities } from '@/game/entities';

/** Frame y of the submarine floating at the water surface, the highest it can swim. */
export function getSurfaceY({ map, surfaceRow }: Pick<GameEntities, 'map' | 'surfaceRow'>) {
  return (map.length - surfaceRow) * CELL_SIZE - SUBMARINE_SIZE;
}
