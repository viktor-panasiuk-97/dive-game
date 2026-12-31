import { LEVEL_CHARS } from '@/game/chars';
import { isSeabedGrowth } from '@/utils/isSeabedGrowth';

describe('isSeabedGrowth', () => {
  it.each([LEVEL_CHARS.plant, LEVEL_CHARS.decor, LEVEL_CHARS.decorRight])('counts "%s"', (char) => {
    expect(isSeabedGrowth(char)).toBe(true);
  });

  it.each([LEVEL_CHARS.water, LEVEL_CHARS.ground, undefined])('does not count "%s"', (char) => {
    expect(isSeabedGrowth(char)).toBe(false);
  });
});
