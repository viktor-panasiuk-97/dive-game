import { BOAT_IDS, BOATS, type BoatConfig } from '@/constants/boats';
import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { isCanvasRectVisible } from './isCanvasRectVisible';
import { createSheet, type FrameSheet } from './sheet';
import type { WorldObject } from './worldObject';

const SCALE = 0.567; // world px per sheet px of a size 1 boat
const WIDTH = 700; // sheet px
const HEIGHT = 300; // sheet px
const DRAFT_LINE = 232; // sheet px from the top, the hull below it is below the waterline
const WATERLINE_OFFSET = CELL_SIZE * 0.2; // world px below the top of the surface cell
const HULL_LENGTH = 688; // sheet px
const BOB_HEIGHT = 4; // world px
const BOB_PERIOD = 3000; // ms

/** One sheet per boat sprite, all framed alike: same size, hull length and keel line. */
const BARGE_SHEETS = Object.fromEntries(
  BOAT_IDS.map((boat) => {
    const { sprite, size } = BOATS[boat];

    return [
      sprite,
      createSheet(SPRITE_SOURCES[sprite], {
        frameWidth: WIDTH,
        frameHeight: HEIGHT,
        drawWidth: WIDTH * SCALE * size,
      }),
    ];
  }),
) as Record<BoatConfig['sprite'], FrameSheet>;

export const getBargeLength = (size: number) => HULL_LENGTH * SCALE * size; // world px

type Surface = Pick<GameEntities, 'map' | 'surfaceRow'>;

/** Canvas y of the top of the water surface cells in world coordinates. */
export const getSurfaceTop = ({ map, surfaceRow }: Surface) =>
  (surfaceRow - map.length) * CELL_SIZE;

/** Canvas y of the line the barge floats on. */
export const getWaterlineY = (surface: Surface) => getSurfaceTop(surface) + WATERLINE_OFFSET;

/** Frame of the barge sprite in world coordinates. */
export const getBargeRect = (surface: Surface, size: number) => ({
  x: (surface.map[0].length * CELL_SIZE - WIDTH * SCALE * size) / 2,
  y: getWaterlineY(surface) - DRAFT_LINE * SCALE * size,
  width: WIDTH * SCALE * size,
  height: HEIGHT * SCALE * size,
});

/** World y of the highest drawn point of the barge. */
export const getBargeTop = (surface: Surface, { size, artTop }: BoatConfig) =>
  getBargeRect(surface, size).y + artTop * SCALE * size;

/** The selected boat bobbing on the waves in the middle of the level. */
export const BARGE_OBJECT: WorldObject = {
  getSheets: ({ boat }) => [BARGE_SHEETS[boat.config.sprite]],
  isActive: (entities, view) =>
    isCanvasRectVisible(view, getBargeRect(entities, entities.boat.config.size), BOB_HEIGHT),
  createDrawer: (drawSprite) => (canvas, entities, now) => {
    const { boat } = entities;
    const { x, y, width, height } = getBargeRect(entities, boat.config.size);
    const bob = Math.sin((now / BOB_PERIOD) * Math.PI * 2) * BOB_HEIGHT;

    drawSprite(canvas, BARGE_SHEETS[boat.config.sprite], 0, 0, x, y + bob, width, height);
  },
};
