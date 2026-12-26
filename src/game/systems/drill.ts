import type { GameSystem } from '@engine/loop/types';

import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, type GameEntities, SUBMARINE_SIZE } from '@/game/entities';
import { getHeading } from '@/utils/getHeading';
import { getSubmarineBox } from '@/utils/getSubmarineBox';

const REACH = 1; // world px

/** World px point just past the submarine's solid part, where the pad or its side points. */
function getDrillPoint({ direction, submarine }: GameEntities) {
  const box = getSubmarineBox(submarine.pitch);
  const heading = getHeading(direction, submarine.side);

  return {
    heading,
    x: submarine.x + box.x + box.width / 2 + heading.x * (box.width / 2 + REACH),
    y: submarine.y + box.y + box.height / 2 + heading.y * (box.height / 2 + REACH),
  };
}

/** While drilling, turns the ground cell at the nose into water. */
export const DrillHandler: GameSystem<GameEntities> = (entities) => {
  const { map, submarine, dugCells } = entities;

  if (!submarine.drilling) return entities;

  const point = getDrillPoint(entities);
  const column = Math.floor(point.x / CELL_SIZE);
  const level = Math.floor(point.y / CELL_SIZE);
  const row = map.length - 1 - level;

  if (map[row]?.[column] !== LEVEL_CHARS.ground) return entities;

  map[row] = map[row].slice(0, column) + LEVEL_CHARS.water + map[row].slice(column + 1);
  dugCells.push({ x: column * CELL_SIZE, y: level * CELL_SIZE });

  const axis = point.heading.y === 0 ? 'y' : 'x';
  const cell = axis === 'y' ? level : column;
  submarine.alignTo = { axis, position: (cell + 0.5) * CELL_SIZE - SUBMARINE_SIZE / 2 };

  return entities;
};
