import { BlendMode } from '@shopify/react-native-skia';

import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';
import type { WorldSheet } from '@engine/graphics/types';
import type { SpriteSource } from '@engine/ui/Sprite';
import { createBlockPictureLayer } from '@engine/graphics/blockPictureLayer';

import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import type { GroundType } from '@/utils/getGroundTypes';
import { createAtlasBatch, getFrameRect } from './atlasBatch';
import { createDepthShade } from './depthShade';
import { forEachGroundTypeTile, GROUND_LAYERS } from './groundTypeTiles';
import { BLOCK_SIZE, TILE_SIZE } from './tileGrid';

const SHEET_COLUMNS = 4;
const SHEET_ROWS = 4;
const MAX_DEPTH_OPACITY = 0.5;
const HALF_CELL = CELL_SIZE / 2; // world px

const createGroundSheet = (source: SpriteSource): WorldSheet => ({
  ...source,
  width: TILE_SIZE * SHEET_COLUMNS,
  height: TILE_SIZE * SHEET_COLUMNS,
  maxScale: CELL_SIZE / TILE_SIZE,
});

const SHEETS: Record<GroundType, WorldSheet> = {
  ground: createGroundSheet(SPRITE_SOURCES.tilesGroundSheet),
  sand: createGroundSheet(SPRITE_SOURCES.tilesSandSheet),
  clay: createGroundSheet(SPRITE_SOURCES.tilesClaySheet),
  stone: createGroundSheet(SPRITE_SOURCES.tilesStoneSheet),
  basalt: createGroundSheet(SPRITE_SOURCES.tilesBasaltSheet),
  gravel: createGroundSheet(SPRITE_SOURCES.tilesGravelSheet),
};

export const GROUND_SHEETS: WorldSheet[] = Object.values(SHEETS);

/** Ground layer: tiles are centered on the cell corners, so their edges follow the cell borders, colored by ground type and darkening with depth. */
export function createGroundLayer({ images, paint }: WorldDrawerResources) {
  const depthShade = createDepthShade(MAX_DEPTH_OPACITY);
  depthShade.paint.setBlendMode(BlendMode.SrcATop);
  const batches = GROUND_LAYERS.map((type) => ({ type, batch: createAtlasBatch() }));

  const layer = createBlockPictureLayer<GameEntities>({
    blockWidth: BLOCK_SIZE,
    blockHeight: BLOCK_SIZE,
    overhang: HALF_CELL,
    record: (canvas, block, entities) => {
      const { map } = entities;
      const firstColumn = Math.max(0, block.left / CELL_SIZE);
      const lastColumn = Math.min(map[0].length, block.right / CELL_SIZE - 1);
      const firstLevel = Math.max(0, block.bottom / CELL_SIZE);
      const lastLevel = Math.min(map.length, block.top / CELL_SIZE - 1);

      depthShade.measure(map);
      // TODO: this layer lowers average FPS on weak devices (Nokia G11); shade the ground without it.
      canvas.saveLayer();

      for (let level = firstLevel; level <= lastLevel; level++) {
        for (let column = firstColumn; column <= lastColumn; column++) {
          forEachGroundTypeTile(entities, column, level, (index, type) => {
            const sprite = images.get(SHEETS[type].source);

            if (!sprite) return;

            batches[GROUND_LAYERS.indexOf(type)].batch.add(
              getFrameRect(sprite.image, index, SHEET_COLUMNS, SHEET_ROWS),
              column * CELL_SIZE - HALF_CELL,
              -level * CELL_SIZE - HALF_CELL,
              CELL_SIZE,
            );
          });
        }
      }

      for (const { type, batch } of batches) {
        const sprite = images.get(SHEETS[type].source);

        if (sprite) batch.draw(canvas, sprite.image, paint);
      }

      canvas.drawRect(
        {
          x: block.left - HALF_CELL,
          y: -block.top - HALF_CELL,
          width: BLOCK_SIZE + CELL_SIZE,
          height: BLOCK_SIZE + CELL_SIZE,
        },
        depthShade.paint,
      );
      canvas.restore();
    },
  });

  return {
    ...layer,
    dispose: () => {
      layer.dispose();
      depthShade.dispose();
    },
  };
}
