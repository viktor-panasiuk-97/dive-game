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

  it('leaves the decor of the next column', () => {
    const entities = createEntities(['^^', '##']);

    mutateClearCell(entities, 0, 0);

    expect(entities.map).toEqual(['~^', '~#']);
  });
});

describe('mutateSetOil', () => {
  it('covers decor and redraws its cell', () => {
    const entities = createEntities(['^', '#']);

    mutateSetOil(entities, 0, 1);

    expect(entities.map).toEqual(['%', '#']);
    expect(entities.dugCells).toHaveLength(1);
  });
});
