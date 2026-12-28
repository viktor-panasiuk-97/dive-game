import type { SkCanvas } from '@shopify/react-native-skia';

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
  createDrawer: (drawSprite: SpritePainter) => ObjectDrawer;
};
