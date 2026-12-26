import type { LoopEntities } from '@engine/loop/types';

import type { Direction } from '@/components/DirectionPad';

export const CELL_SIZE = 100; // world px
export const SUBMARINE_SIZE = CELL_SIZE * 2; // world px

export type GameEntities = LoopEntities & {
  /** Level rows from top to bottom, one `LEVEL_CHARS` char per cell. */
  map: readonly string[];
  submarine: {
    /** Bottom left corner of the box in world px. */
    x: number;
    y: number;
    /** World px / ms, y up. */
    velocity: { x: number; y: number };
    /** Last horizontal heading: 1 right, -1 left. */
    side: 1 | -1;
    /** 1 while the nose points up, -1 down, 0 level. */
    pitch: 1 | 0 | -1;
    /** The drill spins only while this is true. */
    drilling: boolean;
  };
  /** Where the direction pad points. */
  direction: Direction;
};

/** Entities at the start of a level. */
export function createGameEntities(map: readonly string[]): GameEntities {
  return {
    camera: { x: 0, y: 0, scale: 1 },
    map,
    submarine: {
      x: (map[0].length / 2 - 1) * CELL_SIZE,
      y: (map.length - 8) * CELL_SIZE,
      velocity: { x: 0, y: 0 },
      side: 1,
      pitch: 0,
      drilling: false,
    },
    direction: { x: 0, y: 0 },
  };
}
