import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';
import type { WorldSheet } from '@engine/graphics/types';
import { createBlockPictureLayer } from '@engine/graphics/blockPictureLayer';

import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { BLOCK_SIZE } from './tileGrid';

const FRAME_SIZE = 200; // sheet px

export const ROCK_SHEET: WorldSheet = {
  ...SPRITE_SOURCES.tilesBlockedRock,
  width: FRAME_SIZE,
  height: FRAME_SIZE,
  maxScale: CELL_SIZE / FRAME_SIZE,
};

/** Rock layer: a big broken rock over each cell where the drill has found one. */
export function createRockLayer({ images, paint }: WorldDrawerResources) {
  return createBlockPictureLayer<GameEntities>({
    blockWidth: BLOCK_SIZE,
    blockHeight: BLOCK_SIZE,
    record: (canvas, block, { map }) => {
      const sprite = images.get(ROCK_SHEET.source);

      if (!sprite) return;

      const source = { x: 0, y: 0, width: sprite.image.width(), height: sprite.image.height() };
      const firstColumn = Math.max(0, block.left / CELL_SIZE);
      const lastColumn = Math.min(map[0].length, block.right / CELL_SIZE);
      const firstLevel = Math.max(0, block.bottom / CELL_SIZE);
      const lastLevel = Math.min(map.length, block.top / CELL_SIZE);

      for (let level = firstLevel; level < lastLevel; level++) {
        for (let column = firstColumn; column < lastColumn; column++) {
          if (map[map.length - 1 - level][column] !== LEVEL_CHARS.shownRock) continue;

          canvas.drawImageRect(
            sprite.image,
            source,
            {
              x: column * CELL_SIZE,
              y: -(level + 1) * CELL_SIZE,
              width: CELL_SIZE,
              height: CELL_SIZE,
            },
            paint,
          );
        }
      }
    },
  });
}
