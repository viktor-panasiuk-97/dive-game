import groundTypes from '@assets/ground_types.json';
import { LEVEL_CHARS } from '@/game/chars';

export type GroundType = keyof typeof groundTypes.types;

const TYPES_BY_CHAR: ReadonlyMap<string, GroundType> = new Map(
  (Object.keys(groundTypes.types) as GroundType[]).map((type) => [LEVEL_CHARS[type], type]),
);

/** Ground type of the cell (level from the bottom) in the rows from `getGroundRows`. */
export const getGroundType = (ground: readonly string[], column: number, level: number) =>
  TYPES_BY_CHAR.get(ground[ground.length - 1 - level][column]) ?? 'ground';
