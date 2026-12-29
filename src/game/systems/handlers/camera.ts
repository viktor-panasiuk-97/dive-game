import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';
import { clamp } from '@engine/math/clamp';
import { getRandomShakeOffset } from '@engine/motion/shake';
import type { LayoutRectangle } from 'react-native';

import groundTypes from '@assets/ground_types.json';

import { CELL_SIZE, type GameEntities, SUBMARINE_SIZE } from '@/game/entities';
import { getEaseFactor } from '@/utils/getEaseFactor';
import { getGroundType } from '@/utils/getGroundType';
import { isDrillingRock } from '@/utils/isDrillingRock';

const INERTIA = 200; // ms
const SHAKE_PER_HARDNESS = 2; // world px
const ROCK_SHAKE = 12; // world px

/** View start on one axis: centered on `target`, stopped at the level edges. */
function followAxis(target: number, view: number, level: number) {
  if (view >= level) return (level - view) / 2;

  return clamp(target - view / 2, 0, level - view);
}

/** Moves the camera `ease` (0–1) of the way to centering the submarine. */
export function mutateFollowSubmarine(
  { camera, map, submarine }: GameEntities,
  layout: LayoutRectangle,
  ease = 1,
) {
  const x = followAxis(
    submarine.x + SUBMARINE_SIZE / 2,
    layout.width / camera.scale,
    map[0].length * CELL_SIZE,
  );
  const y = followAxis(
    submarine.y + SUBMARINE_SIZE / 2,
    layout.height / camera.scale,
    map.length * CELL_SIZE,
  );

  camera.x += (x - camera.x) * ease;
  camera.y += (y - camera.y) * ease;
}

/** Jitters the camera while a cell is drilled, the harder the ground the stronger, a boulder the most. */
function mutateShake(entities: GameEntities) {
  const { camera, cameraShake, ground, submarine } = entities;
  const target = submarine.drillTarget;
  const type = target && getGroundType(ground, target.column, target.level);
  const groundOffset = type ? groundTypes.types[type].hardness * SHAKE_PER_HARDNESS : 0;
  const maxOffset = isDrillingRock(entities) ? ROCK_SHAKE : groundOffset;

  cameraShake.x = getRandomShakeOffset(1, maxOffset);
  cameraShake.y = getRandomShakeOffset(1, maxOffset);
  camera.x += cameraShake.x;
  camera.y += cameraShake.y;
}

export const CameraHandler: GameSystem<GameEntities> = (entities, { layout, time }) => {
  if (layout) {
    const ease = getEaseFactor(clampFrameDelta(time.delta), INERTIA);

    entities.camera.x -= entities.cameraShake.x;
    entities.camera.y -= entities.cameraShake.y;
    mutateFollowSubmarine(entities, layout, ease);
    mutateShake(entities);
  }

  return entities;
};
