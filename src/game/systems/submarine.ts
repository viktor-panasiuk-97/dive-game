import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';
import { clamp } from '@engine/math/clamp';

import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, type GameEntities, SUBMARINE_SIZE } from '@/game/entities';
import { getEaseFactor } from '@/utils/getEaseFactor';
import { overlapsGround } from '@/utils/overlapsGround';

const SPEED = 0.4; // world px / ms
const INERTIA = 250; // ms

/** Start of the box moved from `from` to `to` that ends flush with the cell edge it ran into. */
function stopAtCell(from: number, to: number) {
  return to > from
    ? Math.floor((to + SUBMARINE_SIZE) / CELL_SIZE) * CELL_SIZE - SUBMARINE_SIZE
    : Math.ceil(to / CELL_SIZE) * CELL_SIZE;
}

/** Moves the submarine with inertia toward the pad direction and turns its nose along it. */
export const SubmarineHandler: GameSystem<GameEntities> = (entities, { time }) => {
  const { map, submarine, direction } = entities;
  const { velocity } = submarine;
  const delta = clampFrameDelta(time.delta);
  const ease = getEaseFactor(delta, INERTIA);
  const maxX = map[0].length * CELL_SIZE - SUBMARINE_SIZE;
  const surfaceRow = map.findIndex((row) => row.includes(LEVEL_CHARS.water));
  const maxY = (map.length - surfaceRow) * CELL_SIZE - SUBMARINE_SIZE;

  velocity.x += (direction.x * SPEED - velocity.x) * ease;
  velocity.y += (direction.y * SPEED - velocity.y) * ease;

  const x = submarine.x + velocity.x * delta;
  const y = submarine.y + velocity.y * delta;

  let nextX = clamp(x, 0, maxX);

  if (overlapsGround(map, nextX, submarine.y, SUBMARINE_SIZE)) {
    nextX = stopAtCell(submarine.x, nextX);
  }

  let nextY = clamp(y, 0, maxY);

  if (overlapsGround(map, nextX, nextY, SUBMARINE_SIZE)) {
    nextY = stopAtCell(submarine.y, nextY);
  }

  submarine.x = nextX;
  submarine.y = nextY;

  if (nextX !== x) velocity.x = 0;
  if (nextY !== y) velocity.y = 0;

  if (Math.abs(direction.y) > Math.abs(direction.x)) {
    submarine.pitch = direction.y > 0 ? 1 : -1;
  } else {
    if (direction.x !== 0) submarine.side = direction.x > 0 ? 1 : -1;
    submarine.pitch = 0;
  }

  if (submarine.y === maxY && submarine.pitch === 1) submarine.pitch = 0;

  return entities;
};
