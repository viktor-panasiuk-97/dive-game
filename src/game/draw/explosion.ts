import type { SkCanvas } from '@shopify/react-native-skia';

import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';
import type { WorldSheet } from '@engine/graphics/types';
import type { SpriteSource } from '@engine/ui/Sprite';

import { mapResources, RESOURCES } from '@/constants/resources';
import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { EXPLOSION_DURATION } from '@/game/systems/explosion';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { MINE_SHEET } from './mine';

const FRAMES = 6;
const MINE_IDLE_FRAMES = 1;
const SIZE = CELL_SIZE * 1.4; // world px

const createResourceSheet = (source: SpriteSource): WorldSheet => ({
  ...source,
  width: 200 * FRAMES,
  height: 200,
  cellWidth: 200,
  cellHeight: 200,
  maxScale: SIZE / 200,
});

const SHEETS = {
  ...mapResources((name) => createResourceSheet(SPRITE_SOURCES[RESOURCES[name].explosionSprite])),
  mine: MINE_SHEET,
};

export const EXPLOSION_SHEETS: WorldSheet[] = Object.values(SHEETS);

/** Draws the resource and mine explosions over their cells, in world coordinates. */
export function createExplosionDrawer({ images, paint }: WorldDrawerResources) {
  return (canvas: SkCanvas, { explosions }: GameEntities) => {
    for (const { column, level, kind, elapsed } of explosions) {
      if (kind === 'ground') continue;

      const sprite = images.get(SHEETS[kind].source);

      if (!sprite) continue;

      const firstFrame = kind === 'mine' ? MINE_IDLE_FRAMES : 0;
      const width = SHEETS[kind].cellWidth! * sprite.scaleX;
      const frame = Math.min(Math.floor((elapsed / EXPLOSION_DURATION) * FRAMES), FRAMES - 1);

      canvas.drawImageRect(
        sprite.image,
        {
          x: (firstFrame + frame) * width,
          y: 0,
          width,
          height: SHEETS[kind].height * sprite.scaleY,
        },
        {
          x: (column + 0.5) * CELL_SIZE - SIZE / 2,
          y: -(level + 0.5) * CELL_SIZE - SIZE / 2,
          width: SIZE,
          height: SIZE,
        },
        paint,
      );
    }
  };
}
