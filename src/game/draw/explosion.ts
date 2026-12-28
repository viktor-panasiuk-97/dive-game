import type { SpriteSource } from '@engine/ui/Sprite';

import { mapResources, RESOURCES } from '@/constants/resources';
import { CELL_SIZE } from '@/game/entities';
import { EXPLOSION_DURATION } from '@/game/systems/handlers/explosion';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { MINE_SHEET } from './mine';
import { createSheet } from './sheet';
import type { WorldObject } from './worldObject';

const FRAME_SIZE = 200; // sheet px
const FRAMES = 6;
const MINE_IDLE_FRAMES = 1;
const SIZE = CELL_SIZE * 1.4; // world px

const createResourceSheet = (source: SpriteSource) =>
  createSheet(source, { frameWidth: FRAME_SIZE, columns: FRAMES, drawWidth: SIZE });

const SHEETS = {
  ...mapResources((name) => createResourceSheet(SPRITE_SOURCES[RESOURCES[name].explosionSprite])),
  mine: MINE_SHEET,
};

/** The resource and mine explosions over their cells. */
export const EXPLOSION_OBJECT: WorldObject = {
  getSheets: () => Object.values(SHEETS),
  createDrawer:
    (drawSprite) =>
    (canvas, { explosions }) => {
      for (const { column, level, kind, elapsed } of explosions) {
        if (kind === 'ground') continue;

        const firstFrame = kind === 'mine' ? MINE_IDLE_FRAMES : 0;
        const frame = Math.min(Math.floor((elapsed / EXPLOSION_DURATION) * FRAMES), FRAMES - 1);

        drawSprite(
          canvas,
          SHEETS[kind],
          firstFrame + frame,
          0,
          (column + 0.5) * CELL_SIZE - SIZE / 2,
          -(level + 0.5) * CELL_SIZE - SIZE / 2,
          SIZE,
          SIZE,
        );
      }
    },
};
