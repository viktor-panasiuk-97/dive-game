import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';
import { clamp } from '@engine/math/clamp';

import groundTypes from '@assets/ground_types.json';

import type { GameEntities } from '@/game/entities';
import { getGroundType } from '@/utils/getGroundType';

const HEAT_UP_DURATION = 2500; // ms of drilling from cold to overheated
const COOL_DOWN_DURATION = 500; // ms from full heat to cold
const OVERHEATED_COOL_DOWN_DURATION = 3000; // ms from full heat to cold
const OVERHEAT_WEAR = 3; // burr health points per second

/** Hardness of the cell being drilled, 0 with no cell. */
function getTargetHardness({ ground, submarine }: GameEntities) {
  const { drillTarget } = submarine;

  if (!drillTarget) return 0;

  const type = getGroundType(ground, drillTarget.column, drillTarget.level);

  return groundTypes.types[type].hardness;
}

/** Heats the burr while it drills, the faster the harder the ground, cools it otherwise and in the ground it stays cool in, and wears it out while it is overheated. */
export const BurrHeatHandler: GameSystem<GameEntities> = (entities, { time }) => {
  const delta = clampFrameDelta(time.delta);
  const { drilling } = entities.submarine;
  const { burr, coolGround } = entities.modules;
  const hardness = getTargetHardness(entities);
  const staysCool =
    hardness > 0 && !!coolGround && hardness <= groundTypes.types[coolGround].hardness;
  const isHeating = drilling && !staysCool;
  const coolDown = entities.burrWasOverheated ? OVERHEATED_COOL_DOWN_DURATION : COOL_DOWN_DURATION;
  // 1 being ground as hard as the burr.
  const heatRate = hardness / burr;
  const change = isHeating ? (delta * heatRate) / HEAT_UP_DURATION : -delta / coolDown;

  entities.burrHeat = clamp(entities.burrHeat + change, 0, 1);

  if (entities.burrHeat === 1) entities.burrWasOverheated = true;
  if (entities.burrHeat === 0) entities.burrWasOverheated = false;

  if (isHeating && entities.burrHeat === 1) {
    entities.burrHealth = Math.max(0, entities.burrHealth - (OVERHEAT_WEAR * delta) / 1000);
  }

  return entities;
};
