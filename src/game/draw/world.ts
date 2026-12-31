import type { WorldDrawer, WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';

import { mutateFillArea, type VisibleArea } from '@engine/loop/visibleRange';

import { OIL_GLINTS_PRESETS, SWAYING_PLANTS_PRESETS } from '@/constants/graphicsPresets';
import { hasCharsInView, mutateUpdateCharsInView } from '@/game/charsInView';
import type { GameEntities } from '@/game/entities';
import { useSettingsStore } from '@/store';
import { BARGE_OBJECT } from './barge';
import { drawBargeIndicator } from './bargeIndicator';
import { CELL_FADE_OBJECT } from './cellFade';
import { FISH_CLOUD_OBJECT, MEDUSA_CLOUD_OBJECT } from './cloud';
import { DYNAMITE_OBJECT } from './dynamite';
import { EXPLOSION_OBJECT } from './explosion';
import { FISH_OBJECT } from './fish';
import { GROUND_BURST_OBJECT } from './groundBurst';
import { HEAP_OBJECT } from './heap';
import { MINE_OBJECT } from './mine';
import { SWAYING_PLANT_OBJECT } from './plant';
import { RADAR_OBJECT } from './radar';
import { createSpritePainter } from './spritePainter';
import { SUBMARINE_OBJECT } from './submarine';
import { createTileLayers, TILE_WORLD_SHEETS } from './tiles';
import { UNLOAD_AREA_OBJECT } from './unloadArea';
import type { WorldObject } from './worldObject';

/** In drawing order, over the tiles. */
const WORLD_OBJECTS: WorldObject[] = [
  CELL_FADE_OBJECT,
  MEDUSA_CLOUD_OBJECT,
  FISH_CLOUD_OBJECT,
  FISH_OBJECT,
  MINE_OBJECT,
  HEAP_OBJECT,
  BARGE_OBJECT,
  UNLOAD_AREA_OBJECT,
  SUBMARINE_OBJECT,
  DYNAMITE_OBJECT,
  GROUND_BURST_OBJECT,
  EXPLOSION_OBJECT,
  RADAR_OBJECT,
];

/** The sheets the level draws, with only the selected boat's and submarine's. */
export const getWorldSheets = (entities: GameEntities) => [
  ...TILE_WORLD_SHEETS,
  ...WORLD_OBJECTS.flatMap((object) => object.getSheets?.(entities) ?? []),
];

/** Whether the object has something to draw: one of its chars is in view or it's active. */
function isObjectWanted(
  { chars, isActive }: WorldObject,
  entities: GameEntities,
  view: VisibleArea,
) {
  if (!chars && !isActive) return true;

  return (
    (chars !== undefined && hasCharsInView(entities.charsInView, chars)) ||
    (isActive?.(entities, view) ?? false)
  );
}

/** Draws the tiles and the objects over them, and the barge indicator on top. */
export function createWorldDrawer(resources: WorldDrawerResources): WorldDrawer<GameEntities> {
  const { graphicsPreset } = useSettingsStore.getState();
  const plantsSway = SWAYING_PLANTS_PRESETS.has(graphicsPreset);
  const tiles = createTileLayers(resources, plantsSway, OIL_GLINTS_PRESETS.has(graphicsPreset));
  const objects = plantsSway ? [SWAYING_PLANT_OBJECT, ...WORLD_OBJECTS] : WORLD_OBJECTS;
  const drawSprite = createSpritePainter(resources);
  const drawers = objects.map((object) => object.createDrawer(drawSprite, resources));
  const view = { left: 0, right: 0, bottom: 0, top: 0 };

  return {
    draw: (canvas, now, entities, layout) => {
      const { x, y, scale } = entities.camera;

      mutateFillArea(view, entities.camera, layout, 0);
      mutateUpdateCharsInView(entities.charsInView, entities.map, view);

      canvas.save();
      canvas.translate(0, layout.height);
      canvas.scale(scale, scale);
      canvas.translate(-x, y);
      tiles.draw(canvas, view, entities, now);
      for (let index = 0; index < objects.length; index++) {
        if (isObjectWanted(objects[index], entities, view)) {
          drawers[index](canvas, entities, now, view);
        }
      }
      canvas.restore();
      drawBargeIndicator(canvas, entities, layout);
    },
    dispose: tiles.dispose,
  };
}
