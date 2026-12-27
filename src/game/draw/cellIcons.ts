import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';
import type { WorldSheet } from '@engine/graphics/types';
import { createBlockPictureLayer } from '@engine/graphics/blockPictureLayer';

import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { BLOCK_SIZE } from './tileGrid';

const ROCK_FRAME_SIZE = 200; // sheet px
const GASOLINE_FRAME_SIZE = 100; // sheet px
const CHEST_FRAME_SIZE = 150; // sheet px
const GASOLINE_SIZE = 60; // world px
const CHEST_SIZE = 140; // world px

type CellIcon = {
  /** Map char of the cells that get the icon. */
  char: string;
  sheet: WorldSheet;
  size: number; // world px
};

function createCellIcon(
  char: string,
  source: (typeof SPRITE_SOURCES)[keyof typeof SPRITE_SOURCES],
  frameSize: number,
  size: number,
): CellIcon {
  const sheet = { ...source, width: frameSize, height: frameSize, maxScale: size / frameSize };

  return { char, sheet, size };
}

/** A big broken rock over each cell where the drill has found one. */
const ROCK = createCellIcon(
  LEVEL_CHARS.shownRock,
  SPRITE_SOURCES.tilesBlockedRock,
  ROCK_FRAME_SIZE,
  CELL_SIZE,
);
const GASOLINE = createCellIcon(
  LEVEL_CHARS.gasoline,
  SPRITE_SOURCES.objectsGasoline,
  GASOLINE_FRAME_SIZE,
  GASOLINE_SIZE,
);
/** A chest where the drill has found one. */
const CHEST = createCellIcon(
  LEVEL_CHARS.shownChest,
  SPRITE_SOURCES.tilesChest,
  CHEST_FRAME_SIZE,
  CHEST_SIZE,
);

/** In drawing order. */
export const CELL_ICONS = [GASOLINE, ROCK, CHEST];

/** A layer with the icon in the middle of each of its cells. */
export function createCellIconLayer(
  { images, paint }: WorldDrawerResources,
  { char, sheet, size }: CellIcon,
) {
  const inset = (CELL_SIZE - size) / 2;

  return createBlockPictureLayer<GameEntities>({
    blockWidth: BLOCK_SIZE,
    blockHeight: BLOCK_SIZE,
    record: (canvas, block, { map }) => {
      const sprite = images.get(sheet.source);

      if (!sprite) return;

      const source = { x: 0, y: 0, width: sprite.image.width(), height: sprite.image.height() };
      const firstColumn = Math.max(0, block.left / CELL_SIZE);
      const lastColumn = Math.min(map[0].length, block.right / CELL_SIZE);
      const firstLevel = Math.max(0, block.bottom / CELL_SIZE);
      const lastLevel = Math.min(map.length, block.top / CELL_SIZE);

      for (let level = firstLevel; level < lastLevel; level++) {
        for (let column = firstColumn; column < lastColumn; column++) {
          if (map[map.length - 1 - level][column] !== char) continue;

          canvas.drawImageRect(
            sprite.image,
            source,
            {
              x: column * CELL_SIZE + inset,
              y: -(level + 1) * CELL_SIZE + inset,
              width: size,
              height: size,
            },
            paint,
          );
        }
      }
    },
  });
}
