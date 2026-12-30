import { CELL_DEPTH } from '@/utils/getDepth';
import { getRadarMarks } from '@/utils/getRadarMarks';
import { isGameOver } from '@/utils/isGameOver';
import { CELL_SIZE, type GameEntities, SUBMARINE_SIZE } from './entities';

/** Sends a radar wave from the submarine's center and wears the radar; a broken one does nothing. */
export function mutateStartRadar(entities: GameEntities) {
  if (entities.radarHealth <= 0 || isGameOver(entities)) return;

  const { submarine, modules } = entities;
  const x = submarine.x + SUBMARINE_SIZE / 2;
  const y = submarine.y + SUBMARINE_SIZE / 2;
  const range = (modules.radar / CELL_DEPTH) * CELL_SIZE;

  entities.radarHealth = Math.max(0, entities.radarHealth - modules.radarWear);
  entities.radar = {
    x,
    y,
    radius: 0,
    range,
    marks: getRadarMarks(entities, x, y, range),
    blinkTime: 0,
  };
  entities.sounds.push('radarPing');
}
