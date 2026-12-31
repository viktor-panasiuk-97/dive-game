import { getOilPath } from '@/utils/getOilPath';

describe('getOilPath', () => {
  it.each(['*', '^', '>'])('lets the oil into a cell with "%s"', (growth) => {
    const path = getOilPath([`#%${growth}`], { column: 1, level: 0 }, [], () => 0);

    expect(path).toEqual([
      { column: 1, level: 0 },
      { column: 2, level: 0 },
    ]);
  });
});
