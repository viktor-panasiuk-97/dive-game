import { LEVEL_CHARS } from '@/game/chars';
import type { GameEntities } from '@/game/entities';
import { getGroundTileIndex } from '@/utils/getGroundTileIndex';
import type { GroundType } from '@/utils/getGroundType';
import { isGround } from '@/utils/isGround';

/** Bottom to top: each type lays its ragged edge over the ones before it. */
export const GROUND_LAYERS: GroundType[] = ['basalt', 'stone', 'clay', 'gravel', 'ground', 'sand'];

const LAYER_CHARS = GROUND_LAYERS.map((type) => LEVEL_CHARS[type]).join('');

/**
 * Calls `draw` for each tile to stack at the grid corner (column, level from the bottom), in order:
 * the lowest type around it fills the whole ground shape, then every higher one covers its own
 * cells, edged like the ground surface.
 */
export function forEachGroundTypeTile(
  { map, ground }: GameEntities,
  column: number,
  level: number,
  draw: (index: number, type: GroundType) => void,
) {
  const shape = getGroundTileIndex(map, column, level);
  let isBase = true;

  for (let layer = 0; shape !== 0 && layer < GROUND_LAYERS.length; layer++) {
    const char = LAYER_CHARS[layer];
    const hasType = getGroundTileIndex(
      map,
      column,
      level,
      (row, cellColumn) => isGround(map[row][cellColumn]) && ground[row][cellColumn] === char,
    );

    if (!hasType) continue;

    const covered = getGroundTileIndex(
      map,
      column,
      level,
      (row, cellColumn) =>
        isGround(map[row][cellColumn]) && LAYER_CHARS.indexOf(ground[row][cellColumn]) >= layer,
    );

    draw(isBase ? shape : covered, GROUND_LAYERS[layer]);
    isBase = false;
  }
}
