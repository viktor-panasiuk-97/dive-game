import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import type { GameEntities } from '@/game/entities';

const SWIM_RATE = 1000 / 150; // L / s, 1000 L last 150 s
const DRILL_RATE = SWIM_RATE * 2; // L / s
const BOOST_RATE_MULTIPLIER = 3;
const PASSIVE_RATE = SWIM_RATE * 0.25; // L / s, part of the swim and drill rates

/** Burns gasoline away from the station, more while the submarine is steered or the drill spins. */
export const GasolineHandler: GameSystem<GameEntities> = (entities, { time }) => {
  const { submarine, direction, station } = entities;

  if (station) return entities;

  const isSwimming = !submarine.drillTarget && (direction.x !== 0 || direction.y !== 0);
  const swimRate = submarine.boosting ? SWIM_RATE * BOOST_RATE_MULTIPLIER : SWIM_RATE;
  const rate =
    PASSIVE_RATE +
    (isSwimming ? swimRate - PASSIVE_RATE : 0) +
    (submarine.drilling ? DRILL_RATE - PASSIVE_RATE : 0);
  const spent = (rate * clampFrameDelta(time.delta)) / 1000;

  entities.gasoline = Math.max(0, entities.gasoline - spent);

  return entities;
};
