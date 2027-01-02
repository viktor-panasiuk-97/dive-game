import { MAX_FRAME_DELTA } from '@engine/loop/frame';

import { LEVEL_CHARS } from '@/game/chars';
import {
  CELL_SIZE,
  createGameEntities,
  DAMAGE_IMMUNITY_DURATION,
  type GameEntities,
  SHIELD_CAPACITY,
} from '@/game/entities';
import { AirHandler } from '@/game/systems/handlers/air';
import { mutateApplyDamage, mutateTakeDamage } from '@/game/systems/handlers/damage';
import { OilDamageHandler } from '@/game/systems/handlers/oilDamage';
import { getBoatConfig } from '@/utils/getBoatConfig';
import { getGroundRows } from '@/utils/getGroundRows';
import { getSubmarineModules } from '@/utils/getSubmarineModules';

const water = Array<string>(10).fill(LEVEL_CHARS.water.repeat(10));
const oil = Array<string>(10).fill(LEVEL_CHARS.oil.repeat(10));

function createEntities(map = water) {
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
  entities.submarine.x = 4 * CELL_SIZE;
  entities.submarine.y = 4 * CELL_SIZE;

  return entities;
}

/** Runs the system for a bit over a second. */
function runSecond(system: typeof AirHandler, entities: GameEntities) {
  const args = { time: { delta: MAX_FRAME_DELTA } } as Parameters<typeof AirHandler>[1];

  for (let time = 0; time <= 1000; time += MAX_FRAME_DELTA) system(entities, args);
}

describe('shield', () => {
  it('starts full', () => {
    expect(createEntities().shield).toBe(SHIELD_CAPACITY);
  });

  it('takes the damage instead of the hull', () => {
    const entities = createEntities();
    const { health } = entities;

    mutateApplyDamage(entities, 33);

    expect(entities.shield).toBe(SHIELD_CAPACITY - 33);
    expect(entities.health).toBe(health);
  });

  it('passes what it cannot take to the hull', () => {
    const entities = createEntities();
    const { health } = entities;
    entities.shield = 10;

    mutateApplyDamage(entities, 33);

    expect(entities.shield).toBe(0);
    expect(entities.health).toBe(health - 23);
  });

  it('leaves the hull at 0 at least', () => {
    const entities = createEntities();

    mutateApplyDamage(entities, SHIELD_CAPACITY + entities.health + 1);

    expect(entities.health).toBe(0);
  });

  it('grants immortality after a hit it takes', () => {
    const entities = createEntities();

    expect(mutateTakeDamage(entities, 33)).toBe(true);
    expect(mutateTakeDamage(entities, 33)).toBe(false);
    expect(entities.immunityTime).toBe(DAMAGE_IMMUNITY_DURATION);
    expect(entities.shield).toBe(SHIELD_CAPACITY - 33);
  });

  it('takes the suffocation damage', () => {
    const entities = createEntities();
    const { health } = entities;
    entities.air = 0;

    runSecond(AirHandler, entities);

    expect(entities.shield).toBe(SHIELD_CAPACITY - 1);
    expect(entities.health).toBe(health);
  });

  it('takes the oil damage', () => {
    const entities = createEntities(oil);
    const { health } = entities;

    runSecond(OilDamageHandler, entities);

    expect(entities.shield).toBe(SHIELD_CAPACITY - 1);
    expect(entities.health).toBe(health);
  });
});
