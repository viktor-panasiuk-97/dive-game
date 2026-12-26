import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import groundTypes from '@assets/ground_types.json';

import { RESOURCES, type Resource } from '@/constants/resources';
import { CELL_SIZE, type GameEntities, SUBMARINE_SIZE, TRUNK_CAPACITY } from '@/game/entities';
import { getEaseFactor } from '@/utils/getEaseFactor';
import { getHeading } from '@/utils/getHeading';
import { getMinedAmount } from '@/utils/getMinedAmount';
import { getResource } from '@/utils/getResource';
import { getSubmarineBox } from '@/utils/getSubmarineBox';
import { getTrunkLoad } from '@/utils/getTrunkLoad';
import { isGround } from '@/utils/isGround';
import { overlapsGround } from '@/utils/overlapsGround';
import { mutateClearCell } from './clearCell';

const REACH = 1; // world px
const HARDNESS_DURATION = 1000; // ms per hardness point
const SINK_DEPTH = 30; // world px
const SINK_OUT_INERTIA = 80; // ms
const TRUNK_FULL_DURATION = 1500; // ms

/** Ground cell just past the submarine's solid part, where the pad or its side points. */
function getCellAhead({ map, direction, submarine }: GameEntities) {
  const box = getSubmarineBox(submarine.pitch);
  const heading = getHeading(direction, submarine.side);
  const x = submarine.x + box.x + box.width / 2 + heading.x * (box.width / 2 + REACH);
  const y = submarine.y + box.y + box.height / 2 + heading.y * (box.height / 2 + REACH);
  const column = Math.floor(x / CELL_SIZE);
  const level = Math.floor(y / CELL_SIZE);

  if (!isGround(map[map.length - 1 - level]?.[column])) return null;

  return { column, level, heading, elapsed: 0 };
}

/** Starts gliding to the middle of the cell across the drilling way. */
function mutateCenter({ submarine }: GameEntities) {
  const { column, level, heading } = submarine.drillTarget!;
  const axis = heading.y === 0 ? 'y' : 'x';
  const cell = axis === 'y' ? level : column;

  submarine.alignTo = { axis, position: (cell + 0.5) * CELL_SIZE - SUBMARINE_SIZE / 2 };
}

/** Puts what the cell yields into the trunk; what doesn't fit is lost and reported. */
function mutateLoadTrunk(entities: GameEntities, resource: Resource) {
  const { trunk } = entities;
  const mined = getMinedAmount(RESOURCES[resource].regularNumberInTile, Math.random);
  const loaded = Math.min(mined, TRUNK_CAPACITY - getTrunkLoad(trunk));

  trunk[resource] += loaded;

  if (loaded > 0) entities.sounds.push('pickup');
  if (loaded < mined) entities.trunkFullTime = TRUNK_FULL_DURATION;
}

/** Turns the drilled cell into water, along with the plant on it, and moves the submarine to where the drill got, if it fits. */
function mutateBreak(entities: GameEntities) {
  const { map, submarine } = entities;
  const { column, level } = submarine.drillTarget!;

  const resource = getResource(map[map.length - 1 - level][column]);

  entities.sounds.push('groundBreak');

  if (resource) {
    entities.booms.push({ column, level, kind: resource, elapsed: 0 });
    mutateLoadTrunk(entities, resource);
  }

  mutateClearCell(entities, column, level);

  submarine.drillTarget = null;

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
 * Locks on the ground cell ahead while drilling and sinks the drill into it, until the cell turns
 * into water after as long as its hardness takes.
 */
export const DrillHandler: GameSystem<GameEntities> = (entities, { time }) => {
  const { submarine } = entities;
  const { sink } = submarine;
  const delta = clampFrameDelta(time.delta);

  entities.trunkFullTime = Math.max(0, entities.trunkFullTime - delta);

  const { map } = entities;
  const locked = submarine.drillTarget;

  // A mine blast can destroy the cell being drilled.
  if (locked && !isGround(map[map.length - 1 - locked.level][locked.column])) {
    submarine.drillTarget = null;
  }

  if (!submarine.drilling) {
    submarine.drillTarget = null;
  } else if (!submarine.drillTarget) {
    submarine.drillTarget = getCellAhead(entities);

    if (submarine.drillTarget) mutateCenter(entities);
  }

  const target = submarine.drillTarget;

  if (!target) {
    const ease = getEaseFactor(delta, SINK_OUT_INERTIA);

    sink.x -= sink.x * ease;
    sink.y -= sink.y * ease;
    return entities;
  }

  const type = entities.groundTypes[map.length - 1 - target.level][target.column];
  const duration = groundTypes.types[type].hardness * HARDNESS_DURATION;

  target.elapsed += delta;

  const depth = Math.min(target.elapsed / duration, 1) * SINK_DEPTH;

  sink.x = target.heading.x * depth;
  sink.y = target.heading.y * depth;

  if (target.elapsed >= duration) mutateBreak(entities);

  return entities;
};
