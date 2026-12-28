import type { GameRenderer } from '@engine/EngineGameScene/GameRenderer';

import { drawSky } from './draw/sky';
import { createWorldDrawer, getWorldSheets } from './draw/world';
import type { GameEntities } from './entities';
import { mutateFollowSubmarine } from './systems/handlers/camera';

const WORLD_HEIGHT = 990; // world px
const NO_PARALLAX: never[] = [];

export const GAME_RENDERER: GameRenderer<GameEntities> = {
  highAssets: {
    version: '',
    getVersion: () => '',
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
  getInitialSheets: (entities) => ({ sheets: getWorldSheets(entities), resident: null }),
  createSheetStreamer: () => ({ update: () => {}, dispose: () => {} }),
  createWorldDrawer,
};
