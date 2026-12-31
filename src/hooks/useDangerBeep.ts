import { useSoundPlayer } from '@engine/audio/hooks';
import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';
import { isGameOver } from '@/utils/isGameOver';

import { useFadedSound } from './useFadedSound';

const FADE = 0.05; // s

const isInDanger = (entities: GameEntities) =>
  (entities.armedMines.length > 0 || entities.dynamites.length > 0) && !isGameOver(entities);

/** Loops the beep while a mine is armed or dynamite is placed and the game isn't paused. */
export function useDangerBeep(loop: GameLoop<GameEntities>, paused: boolean) {
  const beep = useSoundPlayer('mineBeep', { loop: true });

  useFadedSound(loop, beep, isInDanger, FADE, paused);
}
