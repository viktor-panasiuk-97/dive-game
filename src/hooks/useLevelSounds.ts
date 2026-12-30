import { useEffect } from 'react';

import { useSoundPlayer } from '@engine/audio/hooks';
import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';
import { useSettingsStore } from '@/store';
import { getSteering } from '@/utils/getSteering';
import { isDrillingRock } from '@/utils/isDrillingRock';
import { isGameOver } from '@/utils/isGameOver';
import { isInOil } from '@/utils/isInOil';
import { isTransferring } from '@/utils/isTransferring';

import { useDangerBeep } from './useDangerBeep';
import { useQueuedSounds } from './useQueuedSounds';
import { useFadedSound } from './useFadedSound';
import { useLowSupplyAlarm } from './useLowSupplyAlarm';

const SWIM_FADE = 0.4; // s
const DRILL_FADE = 0.25; // s
const CONVEYOR_FADE = 0.2; // s
const BOOST_LOUDNESS = 1.3;
// The sound's level is its boosted volume.
const SWIM_TUNE = { volume: 1 / BOOST_LOUDNESS, rate: 1 };
const BOOST_TUNE = { volume: 1, rate: 2 };
const SPUTTER_STEP = 90; // ms
const SPUTTER_RAMP = 0.03; // s
// Uneven volume and rate factors, so the engine seems to choke and catch again.
const SPUTTER = [
  [1, 0.8],
  [0.9, 0.72],
  [0.25, 0.5],
  [1, 0.85],
  [0.8, 0.68],
  [1, 0.9],
  [0.15, 0.45],
  [0.35, 0.55],
  [1, 0.78],
  [0.7, 0.62],
  [1, 0.82],
];
const toSputterTunes = (tune: typeof SWIM_TUNE) =>
  SPUTTER.map(([volume, rate]) => ({
    volume: tune.volume * volume,
    rate: tune.rate * rate,
    ramp: SPUTTER_RAMP,
  }));
const SWIM_SPUTTER_TUNES = toSputterTunes(SWIM_TUNE);
const BOOST_SPUTTER_TUNES = toSputterTunes(BOOST_TUNE);

const isSwimming = (entities: GameEntities) => {
  const { x, y } = getSteering(entities);

  return !isGameOver(entities) && (x !== 0 || y !== 0);
};
const isDrilling = (entities: GameEntities) => !isGameOver(entities) && entities.submarine.drilling;
const isGrindingRock = (entities: GameEntities) =>
  !isGameOver(entities) && entities.submarine.drilling && isDrillingRock(entities);
const isConveying = (entities: GameEntities) => !isGameOver(entities) && isTransferring(entities);
const getSwimTune = (entities: GameEntities) => {
  const { boosting } = entities.submarine;

  if (!isInOil(entities)) return boosting ? BOOST_TUNE : SWIM_TUNE;

  const tunes = boosting ? BOOST_SPUTTER_TUNES : SWIM_SPUTTER_TUNES;

  return tunes[Math.floor(Date.now() / SPUTTER_STEP) % tunes.length];
};

/**
 * Loops the background drone, the engine sound while the submarine is steered, the drill sound
 * while it drills and a grinding one on a boulder, all but the drone faded in and out. Boosting speeds the engine up and makes it
 * louder. In oil the engine sputters. The conveyor sounds while the station loads or unloads the submarine. The klaxon
 * sounds while gasoline or air is low, the beep while a mine is armed. All loops but the drone
 * stop while the game is `paused`.
 */
export function useLevelSounds(loop: GameLoop<GameEntities>, paused: boolean) {
  const drone = useSoundPlayer('deepDrone', { loop: true });
  const swim = useSoundPlayer('submarineSwim', { loop: true });
  const drill = useSoundPlayer('drillIdle', { loop: true });
  const rockDrill = useSoundPlayer('drillRock', { loop: true });
  const conveyor = useSoundPlayer('conveyor', { loop: true });

  const musicLevel = useSettingsStore((state) => state.musicLevel);

  useEffect(() => {
    drone.current?.setVolume(musicLevel / 100);
    drone.current?.play();
  }, [drone, musicLevel]);

  useQueuedSounds(loop);
  useLowSupplyAlarm(loop);
  useDangerBeep(loop, paused);
  useFadedSound(loop, swim, isSwimming, SWIM_FADE, paused, getSwimTune);
  useFadedSound(loop, drill, isDrilling, DRILL_FADE, paused);
  useFadedSound(loop, rockDrill, isGrindingRock, DRILL_FADE, paused);
  useFadedSound(loop, conveyor, isConveying, CONVEYOR_FADE, paused);
}
