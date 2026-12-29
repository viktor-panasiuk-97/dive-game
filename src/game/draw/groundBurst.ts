import { Skia } from '@shopify/react-native-skia';

import { CELL_SIZE } from '@/game/entities';
import { EXPLOSION_DURATION } from '@/game/systems/handlers/explosion';
import { getCellCenter } from '@/utils/getCellCenter';
import type { WorldObject } from './worldObject';

const DEBRIS_COUNT = 10;
const DEBRIS_SPREAD = CELL_SIZE * 0.75; // world px
const DEBRIS_FALL = CELL_SIZE * 0.35; // world px
const DEBRIS_RADIUS = CELL_SIZE * 0.08; // world px
const DUST_RADIUS = CELL_SIZE * 0.65; // world px
const DUST_OPACITY = 0.55;

const dustPaint = Skia.Paint();
dustPaint.setAntiAlias(true);
dustPaint.setColor(Skia.Color('#a89272'));

const debrisPaint = Skia.Paint();
debrisPaint.setAntiAlias(true);
debrisPaint.setColor(Skia.Color('#5c4630'));

/** The dust and debris bursting from the broken ground cells. */
export const GROUND_BURST_OBJECT: WorldObject = {
  isActive: ({ explosions }) => explosions.length > 0,
  createDrawer:
    () =>
    (canvas, { explosions }) => {
      for (const { column, level, kind, elapsed } of explosions) {
        if (kind !== 'ground') continue;

        const progress = Math.min(elapsed / EXPLOSION_DURATION, 1);
        const spread = 1 - (1 - progress) ** 2;
        const x = getCellCenter(column);
        const y = -getCellCenter(level);

        dustPaint.setAlphaf(DUST_OPACITY * (1 - progress));
        canvas.drawCircle(x, y, DUST_RADIUS * (0.4 + 0.6 * spread), dustPaint);
        debrisPaint.setAlphaf(1 - progress * progress);

        for (let index = 0; index < DEBRIS_COUNT; index++) {
          // Varies the pieces between cells without keeping random values.
          const seed = (index * 7 + column * 3 + level * 5) % DEBRIS_COUNT;
          const angle = ((index + seed / DEBRIS_COUNT) / DEBRIS_COUNT) * Math.PI * 2;
          const distance = DEBRIS_SPREAD * spread * (0.6 + (0.4 * seed) / DEBRIS_COUNT);

          canvas.drawCircle(
            x + Math.cos(angle) * distance,
            y + Math.sin(angle) * distance + DEBRIS_FALL * progress * progress,
            DEBRIS_RADIUS * (1 + (seed % 3) * 0.35) * (1 - progress * 0.5),
            debrisPaint,
          );
        }
      }
    },
};
