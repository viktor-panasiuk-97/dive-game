import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, createGameEntities, SUBMARINE_SIZE } from '@/game/entities';
import { mutatePlaceDynamite } from '@/game/placeDynamite';
import { selectDynamiteCount } from '@/game/selectors';
import { getBoatConfig } from '@/utils/getBoatConfig';
import { getGroundRows } from '@/utils/getGroundRows';
import { getSubmarineModules } from '@/utils/getSubmarineModules';

const map = Array<string>(10).fill(LEVEL_CHARS.water.repeat(10));

/** A submarine with its center in the cell at column 4, level 5. */
function createEntities(dynamite?: number) {
  const entities = createGameEntities({
    levelId: 'level_1',
    map: [...map],
    ground: getGroundRows(map),
    boatConfig: getBoatConfig('minnow'),
    submarine: 'shrimp',
    modules: getSubmarineModules('shrimp'),
    items: dynamite === undefined ? {} : { dynamite, burrRepairBox: 1 },
  });

  entities.surfaceRow = 0;
  entities.submarine.x = 4.5 * CELL_SIZE - SUBMARINE_SIZE / 2;
  entities.submarine.y = 5.5 * CELL_SIZE - SUBMARINE_SIZE / 2;

  return entities;
}

describe('placing dynamite', () => {
  it('spends one from the boat on a charge in the cell at the submarine center', () => {
    const entities = createEntities(2);
    const { items } = entities.boat;

    mutatePlaceDynamite(entities);

    expect(entities.dynamites).toEqual([{ column: 4, level: 5, elapsed: 0 }]);
    expect(entities.boat.items).toEqual({ dynamite: 1, burrRepairBox: 1 });
    expect(entities.boat.items).not.toBe(items);
    expect(items.dynamite).toBe(2);
  });

  it('takes the cell of the center, not of the corner', () => {
    const entities = createEntities(1);
    entities.submarine.x = 5 * CELL_SIZE - SUBMARINE_SIZE / 2;
    entities.submarine.y = 5 * CELL_SIZE - SUBMARINE_SIZE / 2 - 1;

    mutatePlaceDynamite(entities);

    expect(entities.dynamites).toEqual([{ column: 5, level: 4, elapsed: 0 }]);
  });

  it.each([undefined, 0])('does nothing with %s in the boat', (count) => {
    const entities = createEntities(count);
    const { items } = entities.boat;

    mutatePlaceDynamite(entities);

    expect(entities.dynamites).toEqual([]);
    expect(entities.boat.items).toBe(items);
  });

  it('does nothing after the game is over', () => {
    const entities = createEntities(1);
    entities.health = 0;

    mutatePlaceDynamite(entities);

    expect(entities.dynamites).toEqual([]);
    expect(entities.boat.items.dynamite).toBe(1);
  });

  it('puts one charge in a cell and another one in the next', () => {
    const entities = createEntities(3);

    mutatePlaceDynamite(entities);
    mutatePlaceDynamite(entities);

    expect(entities.dynamites).toHaveLength(1);
    expect(entities.boat.items.dynamite).toBe(2);

    entities.submarine.x += CELL_SIZE;
    mutatePlaceDynamite(entities);

    expect(entities.dynamites).toHaveLength(2);
    expect(entities.boat.items.dynamite).toBe(1);
  });

  it('counts what is left in the boat', () => {
    const count = (entities: ReturnType<typeof createEntities>) =>
      selectDynamiteCount({ entities } as Parameters<typeof selectDynamiteCount>[0]);

    expect(count(createEntities())).toBe(0);
    expect(count(createEntities(3))).toBe(3);
  });
});
