import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, createGameEntities, type GameEntities } from '@/game/entities';
import { mutateReleaseAir } from '@/game/releaseAir';
import { AirBlowHandler } from '@/game/systems/handlers/airBlow';
import { SubmarineHandler } from '@/game/systems/handlers/submarine';
import { getBoatConfig } from '@/utils/getBoatConfig';
import { getGroundRows } from '@/utils/getGroundRows';
import { getSubmarineModules } from '@/utils/getSubmarineModules';
import { isSinkingFast } from '@/utils/isSinkingFast';

const FRAME = 10; // ms

const water = LEVEL_CHARS.water.repeat(10);
const ground = LEVEL_CHARS.ground.repeat(10);
const map = [...Array<string>(59).fill(water), ground];

/** A submarine without gasoline, deep water below it. */
function createStranded() {
  const entities = createGameEntities({
    levelId: 'level_1',
    map: [...map],
    ground: getGroundRows(map),
    boatConfig: getBoatConfig('minnow'),
    submarine: 'shrimp',
    modules: getSubmarineModules('shrimp'),
    items: {},
  });

  entities.surfaceRow = 0;
  entities.gasoline = 0;
  entities.submarine.x = 4 * CELL_SIZE;
  entities.submarine.y = 40 * CELL_SIZE;

  return entities;
}

function run(entities: GameEntities, duration: number) {
  const args = { time: { delta: FRAME } } as Parameters<typeof AirBlowHandler>[1];

  for (let time = 0; time < duration; time += FRAME) {
    AirBlowHandler(entities, args);
    SubmarineHandler(entities, args);
  }
}

/** World px sunk during `duration`. */
function sink(entities: GameEntities, duration: number) {
  const start = entities.submarine.y;
  run(entities, duration);

  return start - entities.submarine.y;
}

describe('sinking without gasoline', () => {
  it('turns fast only after a second', () => {
    const entities = createStranded();

    run(entities, 500);
    const slow = sink(entities, 200);
    expect(isSinkingFast(entities)).toBe(false);

    run(entities, 2000);
    const fast = sink(entities, 200);
    expect(isSinkingFast(entities)).toBe(true);

    expect(fast).toBeGreaterThan(slow * 3);
  });

  it('waits a second again after a refill', () => {
    const entities = createStranded();
    run(entities, 1500);

    entities.gasoline = 1;
    run(entities, FRAME);
    entities.gasoline = 0;
    run(entities, 500);

    expect(isSinkingFast(entities)).toBe(false);
  });

  it('waits a second again after the released air stops pushing', () => {
    const entities = createStranded();
    run(entities, 1500);

    mutateReleaseAir(entities);
    const blowTime = entities.airBlowTime;
    run(entities, blowTime);
    expect(isSinkingFast(entities)).toBe(false);

    run(entities, 500);
    expect(isSinkingFast(entities)).toBe(false);

    run(entities, 600);
    expect(isSinkingFast(entities)).toBe(true);
  });
});
