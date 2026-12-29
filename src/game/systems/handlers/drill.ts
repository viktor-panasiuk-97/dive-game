import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import groundTypes from '@assets/ground_types.json';

import { CELL_SIZE, type GameEntities, SUBMARINE_SIZE } from '@/game/entities';
import { mutateBreakCell } from '@/game/systems/drill/breakCell';
import {
  mutateQueueRockReveal,
  mutateRevealChest,
  mutateRevealRocks,
} from '@/game/systems/drill/reveals';
import { mutateFacePad } from '@/game/systems/facePad';
import { getCellCenter } from '@/utils/getCellCenter';
import { getCellChar } from '@/utils/getCellChar';
import { getEaseFactor } from '@/utils/getEaseFactor';
import { getGroundType } from '@/utils/getGroundType';
import { getHeading } from '@/utils/getHeading';
import { getSteering } from '@/utils/getSteering';
import { getSubmarineBox } from '@/utils/getSubmarineBox';
import { isDrillingRock } from '@/utils/isDrillingRock';
import { isGround } from '@/utils/isGround';
import { findTurnPosition } from './submarine';

const REACH = 1; // world px
/** Keeps the drill on between two cells in a row. */
const KEEP_REACH = CELL_SIZE; // world px
const PAD_DEAD_ZONE = 0.25; // part of the knob travel
/** Lower dead zone and a wider angle once locked, so a wobbling thumb keeps the progress. */
const HOLD_DEAD_ZONE = 0.1; // part of the knob travel
const HOLD_ACROSS_RATIO = 1.5;
const HARDNESS_DURATION = 1000; // ms per ground hardness point
const NORMAL_DRILL_SPEED = 100;
const SINK_DEPTH = 30; // world px
const SINK_OUT_INERTIA = 80; // ms

const createCellAhead = () => ({
  column: 0,
  level: 0,
  heading: { x: 1, y: 0 } as ReturnType<typeof getHeading>,
  elapsed: 0,
});

const cellAhead = createCellAhead();
const cellBeyond = createCellAhead();

/** Ground cell at `reach` past the submarine's solid part, where the pad or its side points. Writes it into `out`. */
function getCellAhead(entities: GameEntities, reach: number, out: typeof cellAhead) {
  const { map, submarine } = entities;
  const box = getSubmarineBox(submarine.pitch);
  const heading = getHeading(getSteering(entities), submarine.side);
  const x = submarine.x + box.x + box.width / 2 + heading.x * (box.width / 2 + reach);
  const y = submarine.y + box.y + box.height / 2 + heading.y * (box.height / 2 + reach);
  const column = Math.floor(x / CELL_SIZE);
  const level = Math.floor(y / CELL_SIZE);

  const char = getCellChar(map, column, level);

  if (!isGround(char)) return null;

  out.column = column;
  out.level = level;
  out.heading = heading;

  return out;
}

function isPadPushed(entities: GameEntities) {
  const direction = getSteering(entities);

  return Math.hypot(direction.x, direction.y) > PAD_DEAD_ZONE;
}

/** Whether the pad still points roughly the way the locked cell is drilled. */
function isHeldOnTarget(entities: GameEntities) {
  const direction = getSteering(entities);
  const { heading } = entities.submarine.drillTarget!;
  const along = direction.x * heading.x + direction.y * heading.y;
  const across = Math.abs(heading.y === 0 ? direction.y : direction.x);

  return along > HOLD_DEAD_ZONE && across < along * HOLD_ACROSS_RATIO;
}

/** Whether the pad still heads the way of the last broken cell, with more ground just ahead. */
function isBetweenCells(entities: GameEntities) {
  const { submarine } = entities;
  const { chainHeading } = submarine;

  if (!chainHeading || !isPadPushed(entities)) return false;

  const pad = getHeading(getSteering(entities), submarine.side);

  return (
    pad.x === chainHeading.x &&
    pad.y === chainHeading.y &&
    !!getCellAhead(entities, KEEP_REACH, cellBeyond)
  );
}

/** Starts gliding to the middle of the cell across the drilling way. */
function mutateCenter({ submarine }: GameEntities) {
  const { column, level, heading } = submarine.drillTarget!;
  const axis = heading.y === 0 ? 'y' : 'x';
  const cell = axis === 'y' ? level : column;

  submarine.alignTo = { axis, position: getCellCenter(cell) - SUBMARINE_SIZE / 2 };
}

/** Lets go of the drilled cell; a hidden rock there gets queued to show up. */
function mutateReleaseTarget(entities: GameEntities) {
  const { column, level } = entities.submarine.drillTarget!;

  mutateQueueRockReveal(entities, column, level);
  entities.submarine.drillTarget = null;
}

/**
 * Starts the drill when the pad points into ground, locks on the cell ahead and sinks the drill into
 * it, until the cell turns into water after as long as its hardness takes. A rock gives no progress.
 */
export const DrillHandler: GameSystem<GameEntities> = (entities, { time }) => {
  const { submarine } = entities;
  const { sink } = submarine;
  const delta = clampFrameDelta(time.delta);

  mutateRevealRocks(entities, delta);

  const locked = submarine.drillTarget;

  // A mine blast can destroy the cell being drilled.
  const lockedChar = locked && getCellChar(entities.map, locked.column, locked.level);

  if (locked && !isGround(lockedChar!)) {
    submarine.drillTarget = null;
  }

  if (submarine.drillTarget && (entities.burrHealth <= 0 || !isHeldOnTarget(entities))) {
    mutateReleaseTarget(entities);
  }

  if (!submarine.drillTarget) {
    mutateFacePad(entities);

    const isWorn = entities.burrHealth <= 0;
    const cell = !isWorn && isPadPushed(entities) ? getCellAhead(entities, REACH, cellAhead) : null;

    if (isWorn || !isBetweenCells(entities)) submarine.chainHeading = null;

    submarine.drilling = !!cell || !!submarine.chainHeading;

    // Waits for the nose to turn, unless there is no room for it.
    const isNoseReady =
      !!cell && (submarine.pitch === cell.heading.y || !findTurnPosition(entities, cell.heading.y));

    if (isNoseReady) {
      submarine.drillTarget = { ...cell };
      submarine.chainHeading = null;
      mutateCenter(entities);
      mutateRevealChest(entities, cell.column, cell.level);
    }
  }

  const target = submarine.drillTarget;

  if (!target) {
    const ease = getEaseFactor(delta, SINK_OUT_INERTIA);

    sink.x -= sink.x * ease;
    sink.y -= sink.y * ease;
    return entities;
  }

  const type = getGroundType(entities.ground, target.column, target.level);
  const speed = entities.modules.drill / NORMAL_DRILL_SPEED;
  const duration = (groundTypes.types[type].hardness * HARDNESS_DURATION) / speed;

  if (!isDrillingRock(entities)) {
    target.elapsed += delta;
  }

  const depth = Math.min(target.elapsed / duration, 1) * SINK_DEPTH;

  sink.x = target.heading.x * depth;
  sink.y = target.heading.y * depth;

  if (target.elapsed >= duration) mutateBreakCell(entities);

  return entities;
};
