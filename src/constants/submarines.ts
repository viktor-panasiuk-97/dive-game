import submarines from '@assets/submarines.json';
import type { SPRITE_SOURCES } from '@/game/spriteSources';

export type Submarine = keyof typeof submarines;

type SubmarineConfig = {
  name: string;
  price: number; // credits
  sprite: keyof typeof SPRITE_SOURCES;
  /** Sheet of drill frames in the same box as the body. */
  drillSprite: keyof typeof SPRITE_SOURCES;
  /** Sheet of propeller frames in the same box as the body. */
  fanSprite: keyof typeof SPRITE_SOURCES;
  gasolineCapacity: number; // L
  airCapacity: number; // kg
  trunkCapacity: number; // kg
  health: number; // points
  maxDepth: number; // m, deeper the submarine is overloaded
  radarRange: number; // m
  /** Health points of the radar one scan takes. */
  radarWear: number;
  /** Swim speed multiplier, 1 being the normal one. */
  engine: number;
  /** Drilling speed, 100 being the normal one. */
  drillSpeed: number;
  /** Compared to the ground hardness to set how fast the burr heats. */
  burrHardness: number;
};

/** Typed view of `assets/submarines.json`, the only list of submarines. */
export const SUBMARINES = submarines as unknown as Record<Submarine, SubmarineConfig>;

export const SUBMARINE_IDS = Object.keys(submarines) as Submarine[];
