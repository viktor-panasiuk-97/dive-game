import type { Point, Side } from '@/game/entityTypes';

const UP = { x: 0, y: 1 } as const;
const DOWN = { x: 0, y: -1 } as const;
const RIGHT = { x: 1, y: 0 } as const;
const LEFT = { x: -1, y: 0 } as const;

/** The one axis the submarine points along: the pad's stronger one, else its last side. */
export function getHeading(direction: Point, side: Side) {
  if (Math.abs(direction.y) > Math.abs(direction.x)) return direction.y > 0 ? UP : DOWN;

  return side === 1 ? RIGHT : LEFT;
}
