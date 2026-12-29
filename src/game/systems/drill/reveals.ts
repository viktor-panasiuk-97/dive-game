import { LEVEL_CHARS } from '@/game/chars';
import type { GameEntities } from '@/game/entities';
import { mutateRevealCell } from '@/game/systems/clearCell';
import { findAtCell } from '@/utils/findAtCell';
import { getCellChar } from '@/utils/getCellChar';

const ROCK_REVEAL_DELAY = 1000; // ms

/** Queues the hidden rock in the cell the drill has left to show up; a queued one waits anew. */
export function mutateQueueRockReveal(entities: GameEntities, column: number, level: number) {
  const { map, rockReveals } = entities;
  const queued = findAtCell(rockReveals, column, level);

  if (queued) queued.elapsed = 0;
  else if (getCellChar(map, column, level) === LEVEL_CHARS.rock) {
    rockReveals.push({ column, level, elapsed: 0 });
  }
}

/** Shows the rocks whose delay has passed. */
export function mutateRevealRocks(entities: GameEntities, delta: number) {
  const { rockReveals, submarine } = entities;
  const drilled = submarine.drillTarget;

  for (let index = rockReveals.length - 1; index >= 0; index--) {
    const rock = rockReveals[index];

    // The delay runs only while the drill is off the rock.
    if (drilled?.column === rock.column && drilled.level === rock.level) continue;

    rock.elapsed += delta;

    if (rock.elapsed < ROCK_REVEAL_DELAY) continue;

    mutateRevealCell(entities, rock.column, rock.level, LEVEL_CHARS.shownRock);
    rockReveals.splice(index, 1);
  }
}

/** Shows the chest hidden in the cell. */
export function mutateRevealChest(entities: GameEntities, column: number, level: number) {
  if (getCellChar(entities.map, column, level) !== LEVEL_CHARS.chest) return;

  mutateRevealCell(entities, column, level, LEVEL_CHARS.shownChest);
}
