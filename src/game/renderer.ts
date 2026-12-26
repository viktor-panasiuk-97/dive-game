import type { GameRenderer } from '@engine/EngineGameScene/GameRenderer';

import { drawSky } from './draw/sky';
import { createWorldDrawer, WORLD_SHEETS } from './draw/world';
import { CELL_SIZE, type GameEntities } from './entities';
import { mutateFollowSubmarine } from './systems/camera';

const VISIBLE_ROWS = 8;
const WORLD_HEIGHT = VISIBLE_ROWS * CELL_SIZE; // world px
const NO_PARALLAX: never[] = [];

export const GAME_RENDERER: GameRenderer<GameEntities> = {
  highAssets: {
    version: '',
    getVersion: () => null,
    clearVersion: () => {},
    getUri: async () => null,
  },
  getWorldHeight: () => WORLD_HEIGHT,
  fitCamera: (entities, layout) => {
    entities.camera.scale = layout.height / WORLD_HEIGHT;
    mutateFollowSubmarine(entities, layout);
  },
  getParallaxVariant: () => undefined,
  getNextParallaxVariant: () => undefined,
  getParallaxSheets: () => NO_PARALLAX,
  getParallaxMaxScale: () => 1,
  drawParallax: (canvas, _images, _paint, _variant, _entities, layout) => drawSky(canvas, layout),
  parallaxFadeDuration: 0,
  getInitialSheets: () => ({ sheets: WORLD_SHEETS, resident: null }),
  createSheetStreamer: () => ({ update: () => {}, dispose: () => {} }),
  createWorldDrawer,
};
