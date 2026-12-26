import { Skia } from '@shopify/react-native-skia';
import type { SkCanvas } from '@shopify/react-native-skia';

import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { EXPLOSION_DURATION } from '@/game/systems/explosion';

const DEBRIS_COUNT = 10;
const DEBRIS_SPREAD = CELL_SIZE * 0.75; // world px
const DEBRIS_FALL = CELL_SIZE * 0.35; // world px
const DEBRIS_RADIUS = CELL_SIZE * 0.08; // world px
const DUST_RADIUS = CELL_SIZE * 0.65; // world px
const DUST_OPACITY = 0.55;

/** Draws the dust and debris bursting from the broken ground cells, in world coordinates. */
export function createGroundBurstDrawer() {
  const dustPaint = Skia.Paint();
  dustPaint.setAntiAlias(true);
  dustPaint.setColor(Skia.Color('#a89272'));

  const debrisPaint = Skia.Paint();
  debrisPaint.setAntiAlias(true);
  debrisPaint.setColor(Skia.Color('#5c4630'));

  return {
    draw: (canvas: SkCanvas, { explosions }: GameEntities) => {
      for (const { column, level, kind, elapsed } of explosions) {
        if (kind !== 'ground') continue;

        const progress = Math.min(elapsed / EXPLOSION_DURATION, 1);
        const spread = 1 - (1 - progress) ** 2;
        const x = (column + 0.5) * CELL_SIZE;
        const y = -(level + 0.5) * CELL_SIZE;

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
    dispose: () => {
      dustPaint.dispose();
      debrisPaint.dispose();
    },
  };
}
