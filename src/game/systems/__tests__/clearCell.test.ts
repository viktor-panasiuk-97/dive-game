import { createCharsInView } from '@/game/charsInView';
import type { GameEntities } from '@/game/entities';
import { mutateClearCell, mutateSetOil } from '@/game/systems/clearCell';

const createEntities = (map: string[]) =>
  ({
    map,
    charsInView: createCharsInView(),
    submarine: { noTurnRoom: { pitch: null } },
    dugCells: [],
    cellFades: [],
    explosions: [],
    oilChanges: [],
    oilSpills: [],
    sounds: [],
    heapsSettled: true,
  }) as unknown as GameEntities;

describe('mutateClearCell', () => {
  it.each(['*', '^'])('removes "%s" along with the ground below it', (growth) => {
    const entities = createEntities([growth, '#']);

    mutateClearCell(entities, 0, 0);

    expect(entities.map).toEqual(['~', '~']);
    expect(entities.dugCells).toHaveLength(2);
  });

  it.each([0, 1])('removes the whole decor when the ground of half %i is dug', (column) => {
    const entities = createEntities(['^>', '##']);

    mutateClearCell(entities, column, 0);

    expect(entities.map[0]).toBe('~~');
    expect(entities.dugCells).toHaveLength(3);
  });

  it('leaves the decor of the next columns', () => {
    const entities = createEntities(['~^>', '###']);

    mutateClearCell(entities, 0, 0);

    expect(entities.map).toEqual(['~^>', '~##']);
  });
});

describe('mutateClearCell on decor', () => {
  it('removes only the dug decor of two side by side', () => {
    const entities = createEntities(['^>^>', '####']);

    mutateClearCell(entities, 2, 0);

    expect(entities.map).toEqual(['^>~~', '##~#']);
  });

  it.each([0, 1])('removes the whole decor when its half %i is cleared', (column) => {
    const entities = createEntities(['^>', '##']);

    mutateClearCell(entities, column, 1);

    expect(entities.map).toEqual(['~~', '##']);
  });
});

describe('mutateSetOil', () => {
  it('covers decor, removing all of it', () => {
    const entities = createEntities(['^>', '##']);

    mutateSetOil(entities, 1, 1);

    expect(entities.map).toEqual(['~%', '##']);
    expect(entities.dugCells).toHaveLength(2);
  });
});
