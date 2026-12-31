import type { SkCanvas } from '@shopify/react-native-skia';

import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';
import type { WorldSheet } from '@engine/graphics/types';
import type { VisibleArea } from '@engine/loop/visibleRange';

import type { GameEntities } from '@/game/entities';
import type { SpritePainter } from './spritePainter';

/** Draws in world coordinates. */
export type ObjectDrawer = (
  canvas: SkCanvas,
  entities: GameEntities,
  now: number,
  view: VisibleArea,
) => void;

/** Something drawn over the level tiles every frame. */
export type WorldObject = {
  /** The sheets to decode for the level. */
  getSheets?: (entities: GameEntities) => WorldSheet[];
  /** Codes of the map chars it draws: it's skipped while none of them is in view, unless `isActive`. */
  chars?: readonly number[];
  /** Whether there is something to draw now. Objects without it and `chars` are always drawn. */
  isActive?: (entities: GameEntities, view: VisibleArea) => boolean;
  createDrawer: (drawSprite: SpritePainter, resources: WorldDrawerResources) => ObjectDrawer;
};
