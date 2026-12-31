import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';
import { clamp } from '@engine/math/clamp';

import { CELL_SIZE, type GameEntities, SUBMARINE_SIZE } from '@/game/entities';
import type { Pitch } from '@/game/entityTypes';
import { mutateFacePad } from '@/game/systems/facePad';
import { getCellCenter } from '@/utils/getCellCenter';
import { getEaseFactor } from '@/utils/getEaseFactor';
import { getHeading } from '@/utils/getHeading';
import { getLoadSpeedFactor } from '@/utils/getLoadSpeedFactor';
import { getSteering } from '@/utils/getSteering';
import { getSubmarineBox } from '@/utils/getSubmarineBox';
import { getSurfaceY } from '@/utils/getSurfaceY';
import { getTrunkLoad } from '@/utils/getTrunkLoad';
import { isInOil } from '@/utils/isInOil';
import { isSinkingFast } from '@/utils/isSinkingFast';
import { isSubmarineBlocked } from '@/utils/isSubmarineBlocked';

const SPEED = 0.4; // world px / ms
const BOOST_SPEED_MULTIPLIER = 2;
const OIL_SPEED_FACTOR = 1 / 3;
const SINK_SPEED = 0.15; // world px / ms
const FAST_SINK_SPEED = 0.6; // world px / ms
const BLOW_RISE_SPEED = 0.6; // world px / ms
const INERTIA = 250; // ms
const ALIGN_INERTIA = 120; // ms
const ALIGN_SNAP = 0.5; // world px
const TURN_DEAD_ZONE = 0.25; // part of the knob travel
/** How much stronger than sideways a vertical push must be to turn the nose in open water. */
const TURN_RATIO = 2;

const blowSteering = { x: 0, y: 0 };

/** Where the pad steers a submarine rising on released air: aside, or nose up while it's let go. */
function getBlowSteering({ direction }: GameEntities) {
  blowSteering.x = Math.abs(direction.x) > TURN_DEAD_ZONE ? direction.x : 0;
  blowSteering.y = blowSteering.x === 0 ? 1 : 0;

  return blowSteering;
}

/** Frame position on one axis moved from `from` to `to` that ends flush with the cell edge it ran into. */
function stopAtCell(from: number, to: number, offset: number, size: number) {
  return to > from
    ? Math.floor((to + offset + size) / CELL_SIZE) * CELL_SIZE - offset - size
    : Math.ceil((to + offset) / CELL_SIZE) * CELL_SIZE - offset;
}

/** `position` (index 0) or one of the two nearest ones that put a side of the box on a cell edge. */
function getFitPosition(index: number, position: number, offset: number, size: number) {
  if (index === 0) return position;

  return index === 1
    ? stopAtCell(position, position + 1, offset, size)
    : stopAtCell(position + 1, position, offset, size);
}

const limits = { minX: 0, maxX: 0, minY: 0, maxY: 0 };
const turnPosition = { x: 0, y: 0 };

/** Frame positions that keep the solid part inside the level and below the surface. The returned object is reused by the next call. */
function getLimits(entities: GameEntities, pitch: Pitch) {
  const { map } = entities;
  const box = getSubmarineBox(pitch);

  limits.minX = -box.x;
  limits.maxX = map[0].length * CELL_SIZE - box.x - box.width;
  limits.minY = -box.y;
  limits.maxY = getSurfaceY(entities);

  return limits;
}

/** Nearest position the submarine fits at with the nose turned to `pitch`, if there is one. The returned object is reused by the next call. A failed search is remembered until the position, pitch or map changes. */
export function findTurnPosition(entities: GameEntities, pitch: Pitch) {
  const { map, submarine } = entities;
  const { x, y, noTurnRoom } = submarine;

  if (noTurnRoom.pitch === pitch && noTurnRoom.x === x && noTurnRoom.y === y) return null;

  const box = getSubmarineBox(pitch);
  const { minX, maxX, minY, maxY } = getLimits(entities, pitch);
  let bestShift = Infinity;

  for (let column = 0; column < 3; column++) {
    const nextX = getFitPosition(column, x, box.x, box.width);

    for (let row = 0; row < 3; row++) {
      const nextY = getFitPosition(row, y, box.y, box.height);
      const shift = Math.abs(nextX - x) + Math.abs(nextY - y);
      const isInside = nextX >= minX && nextX <= maxX && nextY >= minY && nextY <= maxY;

      if (isInside && shift < bestShift && !isSubmarineBlocked(map, nextX, nextY, pitch)) {
        turnPosition.x = nextX;
        turnPosition.y = nextY;
        bestShift = shift;
      }
    }
  }

  if (bestShift < Infinity) return turnPosition;

  noTurnRoom.x = x;
  noTurnRoom.y = y;
  noTurnRoom.pitch = pitch;

  return null;
}

/** Turns the nose, shifting the submarine if needed; stays as is when there's no room. */
function mutateTurn(entities: GameEntities, pitch: Pitch) {
  const { submarine } = entities;
  const best = findTurnPosition(entities, pitch);

  if (!best) return;

  submarine.x = best.x;
  submarine.y = best.y;
  submarine.pitch = pitch;
}

/** `position` moved by `step` at most toward the middle of the cell holding the submarine's center. */
function slideToCell(position: number, step: number) {
  const half = SUBMARINE_SIZE / 2;
  const target = getCellCenter(Math.floor((position + half) / CELL_SIZE)) - half;

  return position + clamp(target - position, -step, step);
}

/** Glides toward `alignTo`; dropped on arrival, when blocked or when the pad heads across it. */
function mutateAlign(
  entities: GameEntities,
  delta: number,
  { minX, maxX, minY, maxY }: ReturnType<typeof getLimits>,
) {
  const { map, submarine } = entities;
  const direction = getSteering(entities);
  const { alignTo, pitch, velocity } = submarine;

  if (!alignTo) return;

  const { axis } = alignTo;
  const position =
    axis === 'x' ? clamp(alignTo.position, minX, maxX) : clamp(alignTo.position, minY, maxY);
  const isAcross =
    !submarine.drillTarget &&
    Math.abs(direction[axis]) > Math.abs(direction[axis === 'x' ? 'y' : 'x']);
  const left = position - submarine[axis];
  const isDone = Math.abs(left) <= ALIGN_SNAP;
  const next = isDone ? position : submarine[axis] + left * getEaseFactor(delta, ALIGN_INERTIA);
  const x = axis === 'x' ? next : submarine.x;
  const y = axis === 'y' ? next : submarine.y;

  if (isAcross || isSubmarineBlocked(map, x, y, pitch)) {
    submarine.alignTo = null;
    return;
  }

  submarine[axis] = next;
  velocity[axis] = 0;

  if (isDone) submarine.alignTo = null;
}

/**
 * Moves the submarine with inertia toward the pad direction; its nose turns up or down with it.
 * Oil slows the engine down. With no gasoline the pad is ignored and the submarine sinks, fast
 * after a second, unless released air lifts it.
 */
export const SubmarineHandler: GameSystem<GameEntities> = (entities, { time }) => {
  const { map, submarine } = entities;
  const isOutOfGasoline = entities.gasoline <= 0;

  const isBlowing = isOutOfGasoline && entities.airBlowTime > 0;
  const direction = isBlowing ? getBlowSteering(entities) : getSteering(entities);
  const sinkSpeed = isSinkingFast(entities) ? FAST_SINK_SPEED : SINK_SPEED;
  const driftSpeed = isBlowing ? BLOW_RISE_SPEED : -sinkSpeed;

  if (isOutOfGasoline) submarine.alignTo = null;

  const { velocity } = submarine;
  const delta = clampFrameDelta(time.delta);
  const ease = getEaseFactor(delta, INERTIA);

  if (submarine.drillTarget) {
    velocity.x = 0;
    velocity.y = 0;
    mutateAlign(entities, delta, getLimits(entities, submarine.pitch));
    return entities;
  }

  mutateFacePad(entities);

  if (isBlowing && direction.x !== 0) submarine.side = direction.x > 0 ? 1 : -1;

  const heading = getHeading(direction, submarine.side);
  let limits = getLimits(entities, submarine.pitch);
  const isAtSurface = submarine.y >= limits.maxY;
  const isVerticalPush =
    Math.abs(direction.y) > TURN_DEAD_ZONE &&
    Math.abs(direction.y) > Math.abs(direction.x) * TURN_RATIO;
  // A turned nose stays so until the pad heads sideways.
  const isNoseTurned =
    (submarine.drilling || isVerticalPush || submarine.pitch === heading.y) &&
    !(isAtSurface && heading.y === 1);
  const pitch = isNoseTurned ? heading.y : 0;

  // Turning waits for the glide, so it has room without shifting the submarine at once.
  if (pitch !== submarine.pitch && !submarine.alignTo) {
    mutateTurn(entities, pitch);
    // Looking for room to turn leaves the limits of the other pitch behind.
    limits = getLimits(entities, submarine.pitch);
  }

  const loadFactor = getLoadSpeedFactor(getTrunkLoad(entities.trunk));
  const oilFactor = isInOil(entities) ? OIL_SPEED_FACTOR : 1;
  const cruiseSpeed = SPEED * entities.modules.engine * loadFactor * oilFactor;
  const speed = submarine.boosting ? cruiseSpeed * BOOST_SPEED_MULTIPLIER : cruiseSpeed;

  velocity.x += (direction.x * speed - velocity.x) * ease;
  velocity.y += ((isOutOfGasoline ? driftSpeed : direction.y * speed) - velocity.y) * ease;

  mutateAlign(entities, delta, limits);

  const box = getSubmarineBox(submarine.pitch);
  const { minX, maxX, minY, maxY } = limits;
  const x = submarine.x + velocity.x * delta;
  const y = submarine.y + velocity.y * delta;

  let nextX = clamp(x, minX, maxX);

  if (isSubmarineBlocked(map, nextX, submarine.y, submarine.pitch)) {
    nextX = stopAtCell(submarine.x, nextX, box.x, box.width);
  }

  let nextY = clamp(y, minY, maxY);

  if (isSubmarineBlocked(map, nextX, nextY, submarine.pitch)) {
    nextY = stopAtCell(submarine.y, nextY, box.y, box.height);
  }

  // Steers into a one cell passage the submarine only partly lines up with.
  const step = speed * delta;

  if (!isBlowing && heading.y === 0 && direction.x !== 0 && nextX !== x) {
    const slidY = slideToCell(nextY, step);

    if (!isSubmarineBlocked(map, nextX + heading.x, slidY, submarine.pitch)) nextY = slidY;
  } else if (submarine.pitch !== 0 && heading.y !== 0 && nextY !== y) {
    const slidX = slideToCell(nextX, step);

    if (!isSubmarineBlocked(map, slidX, nextY + heading.y, submarine.pitch)) nextX = slidX;
  }

  if (nextX !== x) velocity.x = 0;
  if (nextY !== y) velocity.y = 0;

  submarine.x = nextX;
  submarine.y = nextY;

  return entities;
};
