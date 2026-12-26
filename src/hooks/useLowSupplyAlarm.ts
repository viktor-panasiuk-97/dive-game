import { useEffect } from 'react';

import { useSoundPlayer } from '@engine/audio/hooks';
import { playEffect } from '@engine/audio/soundEffect';
import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';
import { getSoundsLevel } from '@/store';
import { getAlarmPeriod } from '@/utils/getAlarmPeriod';
import { isGameOver } from '@/utils/isGameOver';

/**
 * Sounds the klaxon while the gasoline or the air is low, more often the less is left.
 * Silent at the station.
 */
export function useLowSupplyAlarm(loop: GameLoop<GameEntities>) {
  const klaxon = useSoundPlayer('klaxon');

  useEffect(() => {
    let playedAt = -Infinity; // ms

    return loop.subscribe(() => {
      const period = getAlarmPeriod(loop.entities);
      const now = performance.now();
      const isSilent = loop.entities.station || isGameOver(loop.entities);

      if (isSilent || period === null || now - playedAt < period) return;

      playedAt = now;
      if (klaxon.current) playEffect(klaxon.current, getSoundsLevel());
    });
  }, [loop, klaxon]);
}
