import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import { LEVEL_CHARS } from '@/game/chars';
import { type GameEntities, OIL_DROP_INTERVAL, OIL_FLOW_DURATION } from '@/game/entities';
import type { Cell } from '@/game/entityTypes';
import { mutateSetFluid } from '@/game/systems/clearCell';
import { findRisingOil } from '@/utils/findRisingOil';
import { getOilPath } from '@/utils/getOilPath';

/** Moves the drops of oil to their places. */
function mutateFloatDrops(entities: GameEntities, delta: number) {
  const { oilDrops } = entities;

  for (let index = oilDrops.length - 1; index >= 0; index--) {
    const drop = oilDrops[index];

    drop.elapsed += delta;

    if (drop.elapsed < drop.path.length * OIL_FLOW_DURATION) continue;

    const { column, level } = drop.path[drop.path.length - 1];

    mutateSetFluid(entities, column, level, LEVEL_CHARS.oil);
    oilDrops.splice(index, 1);
  }
}

/** Sends a drop from the cell to its place. Returns whether there was one. */
function mutateAddDrop(entities: GameEntities, from: Cell, elapsed: number) {
  const { map, surfaceRow, oilDrops } = entities;
  const path = getOilPath(map, surfaceRow, from, oilDrops);

  if (path) oilDrops.push({ path, elapsed });

  return !!path;
}

/** Settled oil floats on once the way up is dug out. */
function mutateLiftOil(entities: GameEntities) {
  const cell = findRisingOil(entities.map, entities.oilDrops);

  if (!cell) {
    entities.oilUnsettled = false;
    return;
  }

  mutateSetFluid(entities, cell.column, cell.level, LEVEL_CHARS.water);
  // It's full size already, so it skips the growing of a new drop.
  mutateAddDrop(entities, cell, OIL_FLOW_DURATION);
}

/** Lets the oil of the broken sources out drop by drop and floats it to its place. */
export const OilHandler: GameSystem<GameEntities> = (entities, { time }) => {
  const { oilSpills } = entities;
  const delta = clampFrameDelta(time.delta);

  mutateFloatDrops(entities, delta);

  if (entities.oilUnsettled) entities.oilLiftTime += delta;

  if (entities.oilLiftTime >= OIL_DROP_INTERVAL) {
    entities.oilLiftTime = 0;
    mutateLiftOil(entities);
  }

  for (let index = oilSpills.length - 1; index >= 0; index--) {
    const spill = oilSpills[index];

    spill.elapsed += delta;

    if (spill.elapsed < OIL_DROP_INTERVAL) continue;

    spill.elapsed = 0;

    // A walled in spill goes on once a cell next to it is dug out.
    if (!mutateAddDrop(entities, spill, 0)) continue;

    spill.remaining -= 1;

    if (spill.remaining <= 0) oilSpills.splice(index, 1);
  }

  return entities;
};
