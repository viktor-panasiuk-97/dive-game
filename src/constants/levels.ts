import intro from '@assets/levels/intro.json';
import level1 from '@assets/levels/level_1.json';
import level2 from '@assets/levels/level_2.json';
import level3 from '@assets/levels/level_3.json';
import level4 from '@assets/levels/level_4.json';
import level5 from '@assets/levels/level_5.json';

import type { Resource } from './resources';

export type LevelConfig = {
  /** Credits taken for every new dive, 0 for a free level. */
  price: number;
  /** Average credits of a chest at the water surface. */
  chestCredits: number;
  /** Part of the plain ground cells that get each find, 0 to 1. */
  finds: Record<'gasoline' | 'rock' | 'chest', number> & { oil?: number };
  /** Resources found in the level: `chance` is the part of the soil cells that get it, `minDepth` is in cells below the first ground row. */
  resources: Partial<Record<Resource, { chance: number; minDepth: number }>>;
  /** Index of the `map` row with the water surface. */
  surfaceRow: number;
  /** Rows from top to bottom, one `LEVEL_CHARS` char per cell. */
  map: string[];
};

const levels = {
  intro,
  level_1: level1,
  level_2: level2,
  level_3: level3,
  level_4: level4,
  level_5: level5,
};

export type LevelId = keyof typeof levels;

/** Typed view of `assets/levels`, the only list of levels, from the easiest one. */
export const LEVELS: Record<LevelId, LevelConfig> = levels;

export const LEVEL_IDS = Object.keys(levels) as LevelId[];

export const FIRST_LEVEL: LevelId = 'level_1';

/** The guided dive: a fixed map and starter gear, never saved. */
export const INTRO_LEVEL: LevelId = 'intro';
