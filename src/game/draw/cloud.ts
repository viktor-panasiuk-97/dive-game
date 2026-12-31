import { loopFrame } from '@engine/animation/spriteFrame';
import { isRectVisible } from '@engine/loop/visibleRange';

import { STILL_CLOUDS_PRESETS } from '@/constants/graphicsPresets';
import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { useSettingsStore } from '@/store';
import { type Cloud, TILES_PER_CELL } from '@/utils/getClouds';
import { createSheet } from './sheet';
import { createSheetBatches } from './sheetBatches';
import type { WorldObject } from './worldObject';

const CLOUD_TILE_SIZE = CELL_SIZE / TILES_PER_CELL; // world px
const FRAME_SIZE = 66; // sheet px
const ROWS = 6;
const TILT_ANGLE = 0.05; // radians
const TILT_DURATION = 1400; // ms
const MAX_FRAME_TIME = 50; // ms, so a pause doesn't make the clouds jump
const TILT_MARGIN = CLOUD_TILE_SIZE * TILT_ANGLE; // world px a tilted tile reaches out of its box

type CloudKind = {
  source: (typeof SPRITE_SOURCES)[keyof typeof SPRITE_SOURCES];
  /** Swim frames in a sheet row. */
  frames: number;
  swimDuration: number; // ms
  axis: 'x' | 'y';
  patrolRange: number; // world px
  patrolSpeed: number; // world px / ms
  getClouds: (entities: GameEntities) => Cloud[];
};

/** Clouds of small animals, each patrolling around its place in the map with its tiles rocking, or still. */
function createCloudObject({
  source,
  frames,
  swimDuration,
  axis,
  patrolRange,
  patrolSpeed,
  getClouds,
}: CloudKind): WorldObject {
  const sheet = createSheet(source, {
    frameWidth: FRAME_SIZE,
    columns: frames,
    rows: ROWS,
    drawWidth: CLOUD_TILE_SIZE,
  });

  return {
    getSheets: () => [sheet],
    createDrawer: (_, resources) => {
      const batches = createSheetBatches(resources, [sheet]);
      const isStill = STILL_CLOUDS_PRESETS.has(useSettingsStore.getState().graphicsPreset);
      const tilt = isStill ? 0 : TILT_ANGLE;
      let time = 0;
      let lastNow: number | null = null;

      return (canvas, entities, now, view) => {
        if (!isStill) time += Math.min(now - (lastNow ?? now), MAX_FRAME_TIME);
        lastNow = now;

        // Goes forward from the middle for a quarter of the lap, back for a half, then forward.
        const lap = (time * patrolSpeed) / (2 * patrolRange);
        const part = (lap + 0.25) % 1;
        const offset = (Math.abs(part - 0.5) * -2 + 0.5) * patrolRange;
        const offsetX = axis === 'x' ? offset : 0;
        const offsetY = axis === 'y' ? offset : 0; // world px, y up
        // The sheets face right: a cloud going left is mirrored as a whole.
        const side = axis === 'x' && part >= 0.5 ? -1 : 1;
        const frame = isStill ? 0 : loopFrame(now, frames, swimDuration);
        const angle = (time / TILT_DURATION) * 2 * Math.PI;

        for (const { x, halfWidth, bottom, top, tiles } of getClouds(entities)) {
          const center = x + offsetX;
          const isVisible = isRectVisible(
            view,
            center - halfWidth,
            bottom + offsetY,
            center + halfWidth,
            top + offsetY,
          );

          if (!isVisible) continue;

          // The view from the middle of the cloud, mirrored like the tiles, on the canvas (y down).
          const viewLeft = (side === 1 ? view.left - center : center - view.right) - TILT_MARGIN;
          const viewRight = (side === 1 ? view.right - center : center - view.left) + TILT_MARGIN;
          const viewTop = offsetY - view.top - TILT_MARGIN;
          const viewBottom = offsetY - view.bottom + TILT_MARGIN;

          for (const tile of tiles) {
            if (tile.left > viewRight || tile.left + CLOUD_TILE_SIZE < viewLeft) continue;
            if (tile.top > viewBottom || tile.top + CLOUD_TILE_SIZE < viewTop) continue;

            batches.add(
              sheet,
              tile.row * frames + ((frame + tile.frameOffset) % frames),
              tile.left,
              tile.top,
              CLOUD_TILE_SIZE,
              Math.sin(angle + tile.phase) * tilt,
            );
          }

          canvas.save();
          canvas.translate(center, -offsetY);
          canvas.scale(side, 1);
          batches.draw(canvas, resources.paint);
          canvas.restore();
        }
      };
    },
  };
}

export const FISH_CLOUD_OBJECT = createCloudObject({
  source: SPRITE_SOURCES.objectsFishCloudSheet,
  frames: 6,
  swimDuration: 700,
  axis: 'x',
  patrolRange: 4 * CELL_SIZE,
  patrolSpeed: 0.045,
  getClouds: ({ fishClouds }) => fishClouds,
});

export const MEDUSA_CLOUD_OBJECT = createCloudObject({
  source: SPRITE_SOURCES.objectsMedusaCloudSheet,
  frames: 8,
  swimDuration: 1200,
  axis: 'y',
  patrolRange: 2 * CELL_SIZE,
  patrolSpeed: 0.03,
  getClouds: ({ medusaClouds }) => medusaClouds,
});
