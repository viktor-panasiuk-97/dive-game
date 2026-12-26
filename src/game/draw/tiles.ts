import {
  type SkCanvas,
  type SkImage,
  type SkPaint,
  Skia,
  TileMode,
} from '@shopify/react-native-skia';

import type { WorldDrawer, WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';
import type { WorldSheet } from '@engine/graphics/types';
import { createBlockPictureLayer } from '@engine/graphics/blockPictureLayer';

import ground from '@assets/images/tiles/ground.webp';
import water from '@assets/images/tiles/water.webp';
import waterSurface from '@assets/images/tiles/water_surface.webp';
import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, type GameEntities } from '@/game/entities';

const TILE_SIZE = 200; // sheet px
const BLOCK_SIZE = CELL_SIZE * 8; // world px
const WATER_OPACITY = 0.7;
const TILE_OVERLAP = 1; // world px
const TILE_DRAW_SIZE = CELL_SIZE + TILE_OVERLAP; // world px
const DEPTH_HEIGHT = CELL_SIZE * 40; // world px
const DEPTH_COLORS = ['rgba(3, 18, 60, 0)', 'rgba(3, 18, 60, 0.8)'].map((color) =>
  Skia.Color(color),
);

const createTileSheet = (source: WorldSheet['source']): WorldSheet => ({
  source,
  width: TILE_SIZE,
  height: TILE_SIZE,
  maxScale: CELL_SIZE / TILE_SIZE,
});

const TILE_SHEETS = {
  ground: createTileSheet(ground),
  water: createTileSheet(water),
  waterSurface: createTileSheet(waterSurface),
};

export const TILE_WORLD_SHEETS: WorldSheet[] = Object.values(TILE_SHEETS);

/** Sheet of the cell, or null for an empty one; water with nothing above it is the surface. */
function getTileSheet(map: readonly string[], row: number, column: number) {
  const char = map[row][column];

  if (char === LEVEL_CHARS.ground) return TILE_SHEETS.ground;
  if (char !== LEVEL_CHARS.water) return null;

  const isSurface = row === 0 || map[row - 1][column] === LEVEL_CHARS.empty;

  return isSurface ? TILE_SHEETS.waterSurface : TILE_SHEETS.water;
}

/** Draws the level tiles in view, cached per block of cells. */
export function createTileDrawer({
  images,
  paint,
}: WorldDrawerResources): WorldDrawer<GameEntities> {
  const waterPaint = paint.copy();
  waterPaint.setAlphaf(WATER_OPACITY);
  const depthPaint = Skia.Paint();
  depthPaint.setAntiAlias(false);
  let depthMap: readonly string[] | null = null;

  const setDepthShader = (map: readonly string[]) => {
    if (map === depthMap) return;

    const surfaceRow = map.findIndex((row) => row.includes(LEVEL_CHARS.water));
    const top = (surfaceRow + 1 - map.length) * CELL_SIZE;
    const shader = Skia.Shader.MakeLinearGradient(
      { x: 0, y: top },
      { x: 0, y: top + DEPTH_HEIGHT },
      DEPTH_COLORS,
      null,
      TileMode.Clamp,
    );
    depthPaint.setShader(shader);
    shader.dispose();
    depthMap = map;
  };

  const drawTile = (
    canvas: SkCanvas,
    image: SkImage,
    left: number,
    top: number,
    tilePaint: SkPaint,
  ) => {
    canvas.drawImageRect(
      image,
      { x: 0, y: 0, width: image.width(), height: image.height() },
      { x: left, y: top, width: TILE_DRAW_SIZE, height: TILE_DRAW_SIZE },
      tilePaint,
    );
  };

  const layer = createBlockPictureLayer<GameEntities>({
    blockWidth: BLOCK_SIZE,
    blockHeight: BLOCK_SIZE,
    overhang: TILE_OVERLAP,
    record: (canvas, block, { map }) => {
      const firstColumn = Math.max(0, block.left / CELL_SIZE);
      const lastColumn = Math.min(map[0].length, block.right / CELL_SIZE);
      const firstRow = Math.max(0, map.length - block.top / CELL_SIZE);
      const lastRow = Math.min(map.length, map.length - block.bottom / CELL_SIZE);

      setDepthShader(map);

      for (let row = firstRow; row < lastRow; row++) {
        for (let column = firstColumn; column < lastColumn; column++) {
          const sheet = getTileSheet(map, row, column);
          const sprite = sheet && images.get(sheet.source);

          if (sprite) {
            drawTile(
              canvas,
              sprite.image,
              column * CELL_SIZE,
              (row - map.length) * CELL_SIZE,
              sheet === TILE_SHEETS.ground ? paint : waterPaint,
            );
          }
        }
      }

      for (let row = firstRow; row < lastRow; row++) {
        for (let column = firstColumn; column < lastColumn; column++) {
          if (getTileSheet(map, row, column) === TILE_SHEETS.water) {
            canvas.drawRect(
              {
                x: column * CELL_SIZE,
                y: (row - map.length) * CELL_SIZE,
                width: CELL_SIZE,
                height: CELL_SIZE,
              },
              depthPaint,
            );
          }
        }
      }
    },
  });

  const view = { left: 0, right: 0, bottom: 0, top: 0 };

  return {
    draw: (canvas, _now, entities, layout) => {
      const { x, y, scale } = entities.camera;

      for (const cell of entities.dugCells) layer.invalidateAt(cell.x, cell.y);
      entities.dugCells.length = 0;

      view.left = x;
      view.right = x + layout.width / scale;
      view.bottom = y;
      view.top = y + layout.height / scale;

      canvas.save();
      canvas.translate(0, layout.height);
      canvas.scale(scale, scale);
      canvas.translate(-x, y);
      layer.draw(canvas, view, entities);
      canvas.restore();
    },
    dispose: () => {
      layer.dispose();
      waterPaint.dispose();
      depthPaint.dispose();
    },
  };
}
