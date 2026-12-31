import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import { type GameEntities, OIL_DROP_INTERVAL, OIL_FLOW_DURATION } from '@/game/entities';
import type { Cell } from '@/game/entityTypes';
import { mutateSetOil } from '@/game/systems/clearCell';
import { getOilPath } from '@/utils/getOilPath';

/** Moves the drops of oil to their places. */
function mutateMoveDrops(entities: GameEntities, delta: number) {
  const { oilDrops } = entities;

  for (let index = oilDrops.length - 1; index >= 0; index--) {
    const drop = oilDrops[index];

    drop.elapsed += delta;

    if (drop.elapsed < drop.path.length * OIL_FLOW_DURATION) continue;

    const { column, level } = drop.path[drop.path.length - 1];

    mutateSetOil(entities, column, level);
    oilDrops.splice(index, 1);
  }
}

/** Sends a drop from the cell to its place. Returns whether there was one. */
function mutateAddDrop(entities: GameEntities, from: Cell) {
  const { map, oilDrops } = entities;
  const path = getOilPath(map, from, oilDrops);

  if (path) oilDrops.push({ path, elapsed: 0 });

  return !!path;
}

/** Lets the oil of the broken sources out drop by drop around them. */
export const OilHandler: GameSystem<GameEntities> = (entities, { time }) => {
  const { oilSpills } = entities;
  const delta = clampFrameDelta(time.delta);

  mutateMoveDrops(entities, delta);

  for (let index = oilSpills.length - 1; index >= 0; index--) {
    const spill = oilSpills[index];

    spill.elapsed += delta;

    if (spill.elapsed < OIL_DROP_INTERVAL) continue;

    spill.elapsed = 0;

    // A walled in spill goes on once a cell next to it is dug out.
    if (!mutateAddDrop(entities, spill)) continue;

    spill.remaining -= 1;

    if (spill.remaining <= 0) oilSpills.splice(index, 1);
  }

  return entities;
};
