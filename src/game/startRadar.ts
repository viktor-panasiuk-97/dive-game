import { CELL_DEPTH } from '@/utils/getDepth';
import { getCellCenter } from '@/utils/getCellCenter';
import { getRadarMarks } from '@/utils/getRadarMarks';
import { isGameOver } from '@/utils/isGameOver';
import { CELL_SIZE, type GameEntities, SUBMARINE_SIZE } from './entities';

/** Sends a radar wave from the submarine's cell and wears the radar; a broken one does nothing. */
export function mutateStartRadar(entities: GameEntities) {
  if (entities.radarHealth <= 0 || isGameOver(entities)) return;

  const { submarine, modules } = entities;
  const x = getCellCenter(Math.floor((submarine.x + SUBMARINE_SIZE / 2) / CELL_SIZE));
  const y = getCellCenter(Math.floor((submarine.y + SUBMARINE_SIZE / 2) / CELL_SIZE));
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
