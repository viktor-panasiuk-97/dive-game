import { LEVEL_CHARS } from '@/game/chars';
import { createGameEntities } from '@/game/entities';
import { getBoatConfig } from '@/utils/getBoatConfig';
import { getGroundRows } from '@/utils/getGroundRows';
import { getSubmarineModules } from '@/utils/getSubmarineModules';

const map = Array<string>(10).fill(LEVEL_CHARS.water.repeat(10));
const modules = getSubmarineModules('shrimp');

const createEntities = (condition?: number) =>
  createGameEntities({
    levelId: 'level_1',
    map: [...map],
    ground: getGroundRows(map),
    boatConfig: getBoatConfig('minnow'),
    submarine: 'shrimp',
    modules,
    items: {},
    condition,
  });

describe('hull at the start of a dive', () => {
  it('is full without a condition', () => {
    expect(createEntities().health).toBe(modules.body);
  });

  it('is the share left, in whole points', () => {
    expect(createEntities(0.33).health).toBe(Math.round(modules.body * 0.33));
  });
});
