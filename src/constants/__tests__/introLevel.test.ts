import { DIVE_STEPS } from '@/constants/diveSteps';
import { INTRO_LEVEL, LEVEL_IDS, LEVELS } from '@/constants/levels';
import { RESOURCE_NAMES, RESOURCES } from '@/constants/resources';
import { LEVEL_CHARS } from '@/game/chars';
import { getShallowestFind } from '@/utils/getShallowestFind';

const { map, price } = LEVELS[INTRO_LEVEL];
const cells = map.join('');
const count = (char: string) => cells.split(char).length - 1;

describe('introduction level', () => {
  it('is free and first in the list', () => {
    expect(price).toBe(0);
    expect(LEVEL_IDS[0]).toBe(INTRO_LEVEL);
  });

  it('has rows of one width', () => {
    expect(new Set(map.map((row) => row.length)).size).toBe(1);
  });

  it('has enough coal for the drill task', () => {
    const [min] = RESOURCES.coal.regularNumberInTile;

    expect(DIVE_STEPS.some((step) => step.id === 'drill')).toBe(true);
    expect(count(RESOURCES.coal.char) * min).toBeGreaterThanOrEqual(100);
  });

  it('has no mines', () => {
    expect(count(LEVEL_CHARS.mine) + count(LEVEL_CHARS.groundMine)).toBe(0);
  });

  it('is left out of where resources are found', () => {
    for (const resource of RESOURCE_NAMES) {
      expect(getShallowestFind(resource).levelId).not.toBe(INTRO_LEVEL);
    }
  });
});
