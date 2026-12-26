import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';

import { getBargeRect, getBargeTop } from '@/game/draw/barge';
import type { GameEntities } from '@/game/entities';

const GAP = 4; // dp

/** Screen point just above the middle of the barge, in dp of the game view of this `height`. */
export function useBargeAnchor(loop: GameLoop<GameEntities>, height: number) {
  const left = useLoopValue(loop, ({ entities: { camera, map } }) => {
    const barge = getBargeRect(map);

    return Math.round((barge.x + barge.width / 2 - camera.x) * camera.scale);
  });
  const top = useLoopValue(loop, ({ entities: { camera, map } }) =>
    Math.round(height + (getBargeTop(map) + camera.y) * camera.scale - GAP),
  );

  return { left, top };
}
