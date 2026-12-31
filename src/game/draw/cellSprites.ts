import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';

import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { getCellCenter } from '@/utils/getCellCenter';
import { getCellChar } from '@/utils/getCellChar';
import { DECOR_SPRITE } from './decor';
import { PLANT_SPRITE } from './plant';
import { createSheet, type FrameSheet } from './sheet';
import { createSheetBatches } from './sheetBatches';
import { createTileLayer, forEachBlockCell } from './tileGrid';

export type CellSprite = {
  /** Map char of the cells that get the sprite. */
  char: string;
  sheet: FrameSheet;
  overhang?: number; // world px
  offsetX?: number; // world px from the middle of the cell
  /** The frame, its width and how far its bottom is above the bottom of the cell, in world px. */
  getFrame: (column: number, level: number) => { frame: number; size: number; bottom: number };
};

/** A single frame sprite in the middle of its cell. */
function createCellIcon(
  char: string,
  source: (typeof SPRITE_SOURCES)[keyof typeof SPRITE_SOURCES],
  frameSize: number,
  size: number,
): CellSprite {
  const icon = { frame: 0, size, bottom: (CELL_SIZE - size) / 2 };

  return {
    char,
    sheet: createSheet(source, { frameWidth: frameSize, drawWidth: size }),
    getFrame: () => icon,
  };
}

/** A big broken rock over each cell with a showing boulder. */
const ROCK = createCellIcon(LEVEL_CHARS.shownRock, SPRITE_SOURCES.tilesBlockedRock, 200, CELL_SIZE);
const GASOLINE = createCellIcon(LEVEL_CHARS.gasoline, SPRITE_SOURCES.objectsGasoline, 100, 60);
/** A chest where the drill has found one. */
const CHEST = createCellIcon(LEVEL_CHARS.shownChest, SPRITE_SOURCES.tilesChest, 100, 70);

/** In drawing order. */
export const CELL_SPRITES = [PLANT_SPRITE, DECOR_SPRITE, GASOLINE, ROCK, CHEST];

const isAppearingAt = (
  { cellFades }: GameEntities,
  char: string,
  column: number,
  level: number,
) => {
  for (let index = 0; index < cellFades.length; index++) {
    const fade = cellFades[index];

    if (fade.isAppearing && fade.column === column && fade.level === level && fade.char === char) {
      return true;
    }
  }

  return false;
};

/** A layer with the sprite on each of its cells, without the ones that are still appearing. */
export function createCellSpriteLayer(
  resources: WorldDrawerResources,
  { char, sheet, overhang, offsetX = 0, getFrame }: CellSprite,
) {
  const batches = createSheetBatches(resources, [sheet]);

  return createTileLayer((canvas, block, entities) => {
    const { map } = entities;

    forEachBlockCell(block, map[0].length, map.length, (column, level) => {
      if (getCellChar(map, column, level) !== char) return;
      if (isAppearingAt(entities, char, column, level)) return;

      const { frame, size, bottom } = getFrame(column, level);

      batches.add(
        sheet,
        frame,
        getCellCenter(column) + offsetX - size / 2,
        -level * CELL_SIZE - bottom - size,
        size,
      );
    });
    batches.draw(canvas, resources.paint);
  }, overhang);
}
