import type { GameEntities } from '@/game/entities';
import { getGroundTileIndex } from '@/utils/getGroundTileIndex';
import type { GroundType } from '@/utils/getGroundTypes';
import { isGround } from '@/utils/isGround';

/** Bottom to top: each type lays its ragged edge over the ones before it. */
export const GROUND_LAYERS: GroundType[] = ['basalt', 'stone', 'clay', 'gravel', 'ground', 'sand'];

/**
 * Calls `draw` for each tile to stack at the grid corner (column, level from the bottom), in order:
 * the lowest type around it fills the whole ground shape, then every higher one covers its own
 * cells, edged like the ground surface.
 */
export function forEachGroundTypeTile(
  { map, groundTypes }: GameEntities,
  column: number,
  level: number,
  draw: (index: number, type: GroundType) => void,
) {
  const shape = getGroundTileIndex(map, column, level);
  let isBase = true;

  for (let layer = 0; shape !== 0 && layer < GROUND_LAYERS.length; layer++) {
    const type = GROUND_LAYERS[layer];
    const hasType = getGroundTileIndex(
      map,
      column,
      level,
      (row, cellColumn) => isGround(map[row][cellColumn]) && groundTypes[row][cellColumn] === type,
    );

    if (!hasType) continue;

    const covered = getGroundTileIndex(
      map,
      column,
      level,
      (row, cellColumn) =>
        isGround(map[row][cellColumn]) &&
        GROUND_LAYERS.indexOf(groundTypes[row][cellColumn]) >= layer,
    );

    draw(isBase ? shape : covered, type);
    isBase = false;
  }
}
