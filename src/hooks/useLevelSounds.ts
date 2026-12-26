import { useEffect } from 'react';

import { useSoundPlayer } from '@engine/audio/hooks';
import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';

import { useFadedSound } from './useFadedSound';

const SWIM_FADE = 0.4; // s
const DRILL_FADE = 0.25; // s

const isSwimming = ({ direction, gasoline }: GameEntities) =>
  gasoline > 0 && (direction.x !== 0 || direction.y !== 0);
const isDrilling = ({ submarine, gasoline }: GameEntities) => gasoline > 0 && submarine.drilling;

/**
 * Loops the background drone, the engine sound while the submarine is steered, and the drill
 * sound while it drills, the last two faded in and out.
 */
export function useLevelSounds(loop: GameLoop<GameEntities>) {
  const drone = useSoundPlayer('deepDrone', { loop: true });
  const swim = useSoundPlayer('submarineSwim', { loop: true });
  const drill = useSoundPlayer('drillIdle', { loop: true });

  useEffect(() => {
    drone.current?.play();
  }, [drone]);

  useFadedSound(loop, swim, isSwimming, SWIM_FADE);
  useFadedSound(loop, drill, isDrilling, DRILL_FADE);
}
