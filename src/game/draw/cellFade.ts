import { CELL_SIZE, FADE_DURATION } from '@/game/entities';
import { getCellCenter } from '@/utils/getCellCenter';
import { getCellChar } from '@/utils/getCellChar';
import { CELL_SPRITES } from './cellSprites';
import type { WorldObject } from './worldObject';

const SPRITES = new Map(CELL_SPRITES.map((sprite) => [sprite.char, sprite]));

/** The cell sprites that are appearing or disappearing; the tile layers draw the rest. */
export const CELL_FADE_OBJECT: WorldObject = {
  isActive: ({ cellFades }) => cellFades.length > 0,
  createDrawer:
    (drawSprite) =>
    (canvas, { map, cellFades }) => {
      for (let index = 0; index < cellFades.length; index++) {
        const { char, column, level, isAppearing, elapsed } = cellFades[index];
        const sprite = SPRITES.get(char);

        if (!sprite) continue;
        // Broken before it has fully appeared: only its disappearing is drawn.
        if (isAppearing && getCellChar(map, column, level) !== char) continue;

        const progress = Math.min(elapsed / FADE_DURATION, 1);
        const { frame, size, bottom } = sprite.getFrame(column, level);

        drawSprite(
          canvas,
          sprite.sheet,
          frame,
          0,
          getCellCenter(column) + (sprite.offsetX ?? 0) - size / 2,
          -level * CELL_SIZE - bottom - size,
          size,
          size,
          isAppearing ? progress : 1 - progress,
        );
      }
    },
};
