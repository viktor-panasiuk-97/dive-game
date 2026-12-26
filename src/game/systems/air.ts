import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import { AIR_CAPACITY, type GameEntities } from '@/game/entities';
import { getSurfaceY } from '@/utils/getSurfaceY';

const DIVE_DURATION = 240; // s on a full tank
const AIR_RATE = AIR_CAPACITY / DIVE_DURATION; // kg / s

/** Uses up air while the submarine is below the water surface. */
export const AirHandler: GameSystem<GameEntities> = (entities, { time }) => {
  const { map, submarine } = entities;

  if (submarine.y >= getSurfaceY(map)) return entities;

  const spent = (AIR_RATE * clampFrameDelta(time.delta)) / 1000;

  entities.air = Math.max(0, entities.air - spent);

  return entities;
};
