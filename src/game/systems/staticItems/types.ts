import type { GameEntities } from '@/game/entities';

/** Sides of the submarine's solid part in world px, y up. */
export type Bounds = { left: number; right: number; bottom: number; top: number };

/** Something lying still in the world that reacts to the submarine coming to it. */
export type StaticItem<Item> = {
  /** Runs every frame before the collisions. */
  tick?: (entities: GameEntities, delta: number) => void;
  /** Candidates for a collision, checked from the last to the first. */
  getItems: (entities: GameEntities, bounds: Bounds) => Item[];
  isColliding: (entities: GameEntities, bounds: Bounds, item: Item) => boolean;
  onCollide: (entities: GameEntities, item: Item) => void;
  /** Runs every frame after the collisions. */
  after?: (entities: GameEntities) => void;
};

/** Erases the item type so configs of different items share one list. */
export const defineStaticItem = <Item>(config: StaticItem<Item>) =>
  // `isColliding` and `onCollide` only get items from the same config's `getItems`
  config as unknown as StaticItem<unknown>;
