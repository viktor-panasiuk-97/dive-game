import boats from '@assets/boats.json';
import type { SPRITE_SOURCES } from '@/game/spriteSources';

export type Boat = keyof typeof boats;

export type BoatConfig = {
  name: string;
  sprite: keyof typeof SPRITE_SOURCES;
  /** Drawn size in the dive, 1 is the smallest boat. */
  size: number;
  /** Sheet px from the top of the sprite, nothing is drawn above it. */
  artTop: number;
  price: number; // credits
  gasolineCapacity: number; // L
  airCapacity: number; // kg
  trunkCapacity: number; // kg
  gasolineRefillRate: number; // L / s
  airRefillRate: number; // kg / s
  /** Kg released at once. */
  unloadStep: number;
  unloadInterval: number; // ms
};

/** Typed view of `assets/boats.json`, the only list of boats. */
export const BOATS = boats as unknown as Record<Boat, BoatConfig>;

export const BOAT_IDS = Object.keys(boats) as Boat[];
