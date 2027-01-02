import { LEVEL_CHARS } from '@/game/chars';
import { createGameEntities, SHIELD_CAPACITY } from '@/game/entities';
import { createSnapshot, type GameSnapshot, mutateResumeSnapshot } from '@/game/snapshot';
import { getBoatConfig } from '@/utils/getBoatConfig';
import { getGroundRows } from '@/utils/getGroundRows';
import { getSubmarineModules } from '@/utils/getSubmarineModules';

const map = Array<string>(10).fill(LEVEL_CHARS.water.repeat(10));

const createEntities = () =>
  createGameEntities({
    levelId: 'level_1',
    map: [...map],
    ground: getGroundRows(map),
    boatConfig: getBoatConfig('minnow'),
    submarine: 'shrimp',
    modules: getSubmarineModules('shrimp'),
    items: {},
  });

describe('dynamite in a saved dive', () => {
  it('is restored with the time burnt, apart from the saved dive', () => {
    const entities = createEntities();
    entities.dynamites.push({ column: 2, level: 3, elapsed: 1200 });

    const snapshot = createSnapshot(entities, 'minnow');
    entities.dynamites[0].elapsed = 2000;

    const resumed = createEntities();
    mutateResumeSnapshot(resumed, snapshot);
    resumed.dynamites[0].elapsed += 100;

    expect(resumed.dynamites).toEqual([{ column: 2, level: 3, elapsed: 1300 }]);
    expect(snapshot.dynamites).toEqual([{ column: 2, level: 3, elapsed: 1200 }]);
  });

  it('is absent in a save made before it', () => {
    const snapshot: Partial<GameSnapshot> = createSnapshot(createEntities(), 'minnow');
    delete snapshot.dynamites;

    const resumed = createEntities();
    mutateResumeSnapshot(resumed, snapshot as GameSnapshot);

    expect(resumed.dynamites).toEqual([]);
  });
});

describe('shield in a saved dive', () => {
  it('is restored as it was left', () => {
    const entities = createEntities();
    entities.shield = 40;

    const resumed = createEntities();
    mutateResumeSnapshot(resumed, createSnapshot(entities, 'minnow'));

    expect(resumed.shield).toBe(40);
  });

  it('is full in a save made before it', () => {
    const snapshot: Partial<GameSnapshot> = createSnapshot(createEntities(), 'minnow');
    delete snapshot.shield;

    const resumed = createEntities();
    mutateResumeSnapshot(resumed, snapshot as GameSnapshot);

    expect(resumed.shield).toBe(SHIELD_CAPACITY);
  });
});
