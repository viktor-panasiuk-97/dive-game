import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import { type GameEntities, RADAR_RADIUS } from '@/game/entities';

const WAVE_SPEED = 0.5; // world px / ms

/** Widens the radar wave up to its full radius. */
export const RadarHandler: GameSystem<GameEntities> = (entities, { time }) => {
  const { radar } = entities;

  if (!radar) return entities;

  radar.radius = Math.min(RADAR_RADIUS, radar.radius + clampFrameDelta(time.delta) * WAVE_SPEED);

  return entities;
};
