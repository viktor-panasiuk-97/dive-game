import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import { GASOLINE_CAPACITY, type GameEntities } from '@/game/entities';

const SWIM_DURATION = 150; // s on a full tank
const SWIM_RATE = GASOLINE_CAPACITY / SWIM_DURATION; // L / s
const DRILL_RATE = SWIM_RATE * 2; // L / s

/** Burns gasoline while the submarine is steered and while the drill spins. */
export const GasolineHandler: GameSystem<GameEntities> = (entities, { time }) => {
  const { submarine, direction } = entities;
  const isSwimming = !submarine.drillTarget && (direction.x !== 0 || direction.y !== 0);
  const rate = (isSwimming ? SWIM_RATE : 0) + (submarine.drilling ? DRILL_RATE : 0);
  const spent = (rate * clampFrameDelta(time.delta)) / 1000;

  entities.gasoline = Math.max(0, entities.gasoline - spent);

  return entities;
};
