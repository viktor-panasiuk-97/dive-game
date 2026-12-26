import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';

import { getBargeRect } from '@/game/draw/barge';
import type { GameEntities } from '@/game/entities';

const MIN_TOP = 96; // dp, below the bars at the top

/** Screen point of the top middle of the barge, in dp of the game view of this `height`. */
export function useBargeAnchor(loop: GameLoop<GameEntities>, height: number) {
  const left = useLoopValue(loop, ({ entities: { camera, map } }) => {
    const barge = getBargeRect(map);

    return Math.round((barge.x + barge.width / 2 - camera.x) * camera.scale);
  });
  const top = useLoopValue(loop, ({ entities: { camera, map } }) =>
    Math.round(height + (getBargeRect(map).y + camera.y) * camera.scale),
  );

  return { left, top: Math.max(MIN_TOP, top) };
}
