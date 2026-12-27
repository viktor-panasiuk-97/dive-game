import type { SpriteSheet } from '@engine/ui/Sprite/Sprite';

import { SPRITE_SOURCES } from '@/game/spriteSources';
import type { GroundType } from './getGroundTypes';

const TILE_SIZE = 200; // sheet px
const SHEET_COLUMNS = 4;

const TILE_SHEETS: Record<GroundType, keyof typeof SPRITE_SOURCES> = {
  ground: 'tilesGroundSheet',
  sand: 'tilesSandSheet',
  clay: 'tilesClaySheet',
  stone: 'tilesStoneSheet',
  basalt: 'tilesBasaltSheet',
  gravel: 'tilesGravelSheet',
};

/** Column and row of the tile surrounded by ground on all sides. */
export const FULL_GROUND_TILE = 3;

/** UI sheet with the tiles of the ground type. */
export const getGroundSheet = (type: GroundType): SpriteSheet => ({
  source: SPRITE_SOURCES[TILE_SHEETS[type]].source,
  width: TILE_SIZE * SHEET_COLUMNS,
  height: TILE_SIZE * SHEET_COLUMNS,
  cellWidth: TILE_SIZE,
  cellHeight: TILE_SIZE,
});
