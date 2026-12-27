import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import type { GameEntities } from '@/game/entities';

const HEAT_UP_DURATION = 1000; // ms of drilling from cold to overheated
const COOL_DOWN_DURATION = 500; // ms from full heat to cold
const OVERHEATED_COOL_DOWN_DURATION = 3000; // ms from full heat to cold
const OVERHEAT_WEAR = 3; // burr health points per second

/** Heats the burr while it drills, cools it otherwise, and wears it out while it is overheated. */
export const BurrHeatHandler: GameSystem<GameEntities> = (entities, { time }) => {
  const delta = clampFrameDelta(time.delta);
  const { drilling } = entities.submarine;
  const coolDown = entities.burrWasOverheated ? OVERHEATED_COOL_DOWN_DURATION : COOL_DOWN_DURATION;
  const change = drilling ? delta / HEAT_UP_DURATION : -delta / coolDown;

  entities.burrHeat = Math.min(1, Math.max(0, entities.burrHeat + change));

  if (entities.burrHeat === 1) entities.burrWasOverheated = true;
  if (entities.burrHeat === 0) entities.burrWasOverheated = false;

  if (drilling && entities.burrHeat === 1) {
    entities.burrHealth = Math.max(0, entities.burrHealth - (OVERHEAT_WEAR * delta) / 1000);
  }

  return entities;
};
