import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import { type GameEntities, RADAR_RADIUS } from '@/game/entities';

const WAVE_SPEED = 0.5; // world px / ms
const BLINK_DURATION = 1000; // ms

/** Widens the radar wave up to its full radius, lets the marks blink and removes them. */
export const RadarHandler: GameSystem<GameEntities> = (entities, { time }) => {
  const { radar } = entities;

  if (!radar) return entities;

  const delta = clampFrameDelta(time.delta);

  if (radar.radius < RADAR_RADIUS) {
    radar.radius = Math.min(RADAR_RADIUS, radar.radius + delta * WAVE_SPEED);
  } else {
    radar.blinkTime += delta;

    if (radar.blinkTime >= BLINK_DURATION) entities.radar = null;
  }

  return entities;
};
