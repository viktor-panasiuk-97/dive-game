import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';
import { GAME_OVER_SYSTEMS, SYSTEMS } from '@/game/systems';
import { isGameOver } from '@/utils/isGameOver';

const selectGameOver = ({ entities }: GameLoop<GameEntities>) => isGameOver(entities);
const selectExploding = ({ entities }: GameLoop<GameEntities>) =>
  isGameOver(entities) && (entities.explosions.length > 0 || entities.dynamites.length > 0);

/** What the loop runs; after the game is over it goes on until the dynamite and the explosions finish. */
export function useGameOver(loop: GameLoop<GameEntities>) {
  const isOver = useLoopValue(loop, selectGameOver);
  const isExploding = useLoopValue(loop, selectExploding);

  return {
    systems: isOver ? GAME_OVER_SYSTEMS : SYSTEMS,
    running: !isOver || isExploding,
    showsGameOver: isOver && !isExploding,
  };
}
