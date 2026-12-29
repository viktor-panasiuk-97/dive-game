import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import groundTypes from '@assets/ground_types.json';

import { LEVELS } from '@/constants/levels';
import { RESOURCES } from '@/constants/resources';
import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, GASOLINE_CAN_AMOUNT, type GameEntities, SUBMARINE_SIZE } from '@/game/entities';
import { getChestCredits } from '@/utils/getChestCredits';
import { getDepthAt } from '@/utils/getDepth';
import { getEaseFactor } from '@/utils/getEaseFactor';
import { getGroundType } from '@/utils/getGroundType';
import { getHeading } from '@/utils/getHeading';
import { getMinedAmount } from '@/utils/getMinedAmount';
import { getResource } from '@/utils/getResource';
import { getSteering } from '@/utils/getSteering';
import { getSubmarineBox } from '@/utils/getSubmarineBox';
import { isDrillingRock } from '@/utils/isDrillingRock';
import { isGround } from '@/utils/isGround';
import { overlapsGround } from '@/utils/overlapsGround';
import { mutateClearCell, mutateRevealCell } from '@/game/systems/clearCell';
import { mutateLoadTrunk } from '@/game/systems/loadTrunk';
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
const TILE_WEAR = 1; // burr health points
const ROCK_REVEAL_DELAY = 1000; // ms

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

  const char = map[map.length - 1 - level]?.[column];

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

/** Faces the pad's way, as steering does; it doesn't run while a cell is locked. */
function mutateFacePad(entities: GameEntities) {
  const { submarine } = entities;
  const direction = getSteering(entities);

  if (direction.x !== 0 && Math.abs(direction.x) >= Math.abs(direction.y)) {
    submarine.side = direction.x > 0 ? 1 : -1;
  }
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

  submarine.alignTo = { axis, position: (cell + 0.5) * CELL_SIZE - SUBMARINE_SIZE / 2 };
}

function getCellChar({ map }: GameEntities, column: number, level: number) {
  return map[map.length - 1 - level]?.[column];
}

/** Lets go of the drilled cell; a hidden rock there gets queued to show up. */
function mutateReleaseTarget(entities: GameEntities) {
  const { submarine, rockReveals } = entities;
  const { column, level } = submarine.drillTarget!;
  let queued = null;

  for (let index = 0; index < rockReveals.length && !queued; index++) {
    const rock = rockReveals[index];

    if (rock.column === column && rock.level === level) queued = rock;
  }

  if (queued) queued.elapsed = 0;
  else if (getCellChar(entities, column, level) === LEVEL_CHARS.rock) {
    rockReveals.push({ column, level, elapsed: 0 });
  }

  submarine.drillTarget = null;
}

/** Shows the rocks whose delay has passed. */
function mutateRevealRocks(entities: GameEntities, delta: number) {
  const { rockReveals, submarine } = entities;
  const drilled = submarine.drillTarget;

  for (let index = rockReveals.length - 1; index >= 0; index--) {
    const rock = rockReveals[index];

    // The delay runs only while the drill is off the rock.
    if (drilled?.column === rock.column && drilled.level === rock.level) continue;

    rock.elapsed += delta;

    if (rock.elapsed < ROCK_REVEAL_DELAY) continue;

    mutateRevealCell(entities, rock.column, rock.level, LEVEL_CHARS.shownRock);
    rockReveals.splice(index, 1);
  }
}

/** Shows the chest hidden in the cell. */
function mutateRevealChest(entities: GameEntities, column: number, level: number) {
  if (getCellChar(entities, column, level) !== LEVEL_CHARS.chest) return;

  mutateRevealCell(entities, column, level, LEVEL_CHARS.shownChest);
}

/** Turns the drilled cell into water, along with the plant on it, and moves the submarine to where the drill got, if it fits. */
function mutateBreak(entities: GameEntities) {
  const { map, submarine } = entities;
  const { column, level, heading } = submarine.drillTarget!;

  const char = map[map.length - 1 - level][column];
  const resource = getResource(char);

  entities.sounds.push('groundBreak');
  entities.burrHealth = Math.max(0, entities.burrHealth - TILE_WEAR);

  if (resource) {
    entities.explosions.push({ column, level, kind: resource, elapsed: 0 });
    const mined = getMinedAmount(RESOURCES[resource].regularNumberInTile, Math.random);

    mutateLoadTrunk(entities, resource, mined);
  }

  if (char === LEVEL_CHARS.gasoline) {
    entities.gasoline = Math.min(
      entities.capacity.gasoline,
      entities.gasoline + GASOLINE_CAN_AMOUNT,
    );
    entities.sounds.push('pickup');
  }

  if (char === LEVEL_CHARS.shownChest) {
    const depth = getDepthAt(entities, level * CELL_SIZE);

    const { chestCredits } = LEVELS[entities.levelId];
    const credits = getChestCredits(chestCredits, depth, Math.random);

    entities.foundCredits += credits;
    entities.chestIncome += credits;
    entities.pickupCount += 1;
    entities.pickups = [
      ...entities.pickups,
      { id: entities.pickupCount, resource: 'credits', amount: credits, elapsed: 0 },
    ];
    entities.sounds.push('pickup');
  }

  mutateClearCell(entities, column, level);

  submarine.drillTarget = null;
  submarine.chainHeading = heading;

  const box = getSubmarineBox(submarine.pitch);
  const x = submarine.x + submarine.sink.x;
  const y = submarine.y + submarine.sink.y;

  if (overlapsGround(map, x + box.x, y + box.y, box.width, box.height)) return;

  submarine.x = x;
  submarine.y = y;
  submarine.sink.x = 0;
  submarine.sink.y = 0;
}

/**
 * Starts the drill when the pad points into ground, locks on the cell ahead and sinks the drill into
 * it, until the cell turns into water after as long as its hardness takes. A rock gives no progress.
 */
export const DrillHandler: GameSystem<GameEntities> = (entities, { time }) => {
  const { submarine } = entities;
  const { sink } = submarine;
  const delta = clampFrameDelta(time.delta);

  entities.trunkFullTime = Math.max(0, entities.trunkFullTime - delta);

  mutateRevealRocks(entities, delta);

  const locked = submarine.drillTarget;

  // A mine blast can destroy the cell being drilled.
  const lockedChar = locked && getCellChar(entities, locked.column, locked.level);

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
  const speed = submarine.drillSpeed / NORMAL_DRILL_SPEED;
  const duration = (groundTypes.types[type].hardness * HARDNESS_DURATION) / speed;

  if (!isDrillingRock(entities)) {
    target.elapsed += delta;
  }

  const depth = Math.min(target.elapsed / duration, 1) * SINK_DEPTH;

  sink.x = target.heading.x * depth;
  sink.y = target.heading.y * depth;

  if (target.elapsed >= duration) mutateBreak(entities);

  return entities;
};
