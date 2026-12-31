import { MAX_FRAME_DELTA } from '@engine/loop/frame';

import { LEVEL_CHARS } from '@/game/chars';
import { createGameEntities, DYNAMITE_FUSE_DURATION, type GameEntities } from '@/game/entities';
import { DynamiteHandler } from '@/game/systems/handlers/dynamite';
import { getBoatConfig } from '@/utils/getBoatConfig';
import { getGroundRows } from '@/utils/getGroundRows';
import { getSubmarineModules } from '@/utils/getSubmarineModules';

const map = Array<string>(10).fill(LEVEL_CHARS.water.repeat(10));

function createEntities(...cells: [column: number, level: number, elapsed: number][]) {
  const entities = createGameEntities({
    levelId: 'level_1',
    map: [...map],
    ground: getGroundRows(map),
    boatConfig: getBoatConfig('minnow'),
    submarine: 'shrimp',
    modules: getSubmarineModules('shrimp'),
    items: {},
  });

  entities.dynamites = cells.map(([column, level, elapsed]) => ({ column, level, elapsed }));

  return entities;
}

const tick = (entities: GameEntities, delta = MAX_FRAME_DELTA) =>
  DynamiteHandler(entities, { time: { delta } } as Parameters<typeof DynamiteHandler>[1]);

const blasts = ({ explosions }: GameEntities) =>
  explosions.map(({ column, level }) => [column, level]);

describe('DynamiteHandler', () => {
  it('blows up and removes the charge after 3 seconds', () => {
    const entities = createEntities([2, 2, 0]);

    for (let time = MAX_FRAME_DELTA; time < 3000; time += MAX_FRAME_DELTA) tick(entities);

    expect(entities.dynamites).toHaveLength(1);
    expect(entities.explosions).toEqual([]);

    tick(entities);

    expect(entities.dynamites).toEqual([]);
    expect(blasts(entities)).toEqual([[2, 2]]);
  });

  it('does not let a long frame burn the whole fuse', () => {
    const entities = createEntities([2, 2, 0]);

    tick(entities, DYNAMITE_FUSE_DURATION);

    expect(entities.dynamites).toEqual([{ column: 2, level: 2, elapsed: MAX_FRAME_DELTA }]);
  });

  it('keeps the charges still burning', () => {
    const entities = createEntities([1, 1, DYNAMITE_FUSE_DURATION - 1], [7, 7, 0]);

    tick(entities);

    expect(entities.dynamites).toEqual([{ column: 7, level: 7, elapsed: MAX_FRAME_DELTA }]);
    expect(blasts(entities)).toEqual([[1, 1]]);
  });

  it('sets off a charge placed earlier in the blast on the next tick', () => {
    const entities = createEntities([3, 2, 0], [2, 2, DYNAMITE_FUSE_DURATION - 1]);

    tick(entities);

    expect(entities.dynamites).toHaveLength(1);
    expect(blasts(entities)).toEqual([[2, 2]]);

    tick(entities);

    expect(entities.dynamites).toEqual([]);
    expect(blasts(entities)).toEqual([
      [2, 2],
      [3, 2],
    ]);
  });

  it('sets off a chain of charges placed later in the blast', () => {
    const entities = createEntities([2, 2, DYNAMITE_FUSE_DURATION - 1], [3, 2, 0], [4, 2, 0]);

    tick(entities);
    tick(entities);

    expect(entities.dynamites).toEqual([]);
    expect(blasts(entities)).toEqual([
      [2, 2],
      [3, 2],
      [4, 2],
    ]);
  });
});
