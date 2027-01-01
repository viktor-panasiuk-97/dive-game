import { LEVEL_IDS, LEVELS } from '@/constants/levels';
import { getLevelResources } from '@/utils/getLevelResources';

jest.mock('@/constants/levels', () => {
  const rule = (chance: number) => ({ chance, minDepth: 0 });

  return {
    LEVEL_IDS: ['mixed', 'placed', 'common'],
    LEVELS: {
      mixed: {
        resources: {
          diamond: rule(0.009),
          gold: rule(0.01),
          quartz: rule(0.039),
          iron: rule(0.04),
          coal: rule(0.2),
        },
      },
      placed: { resources: { coal: rule(0), gold: rule(0) } },
      common: { resources: { coal: rule(0.1) } },
    },
  };
});

const group = (levelId: string) => getLevelResources(levelId as keyof typeof LEVELS);

describe('getLevelResources', () => {
  it('groups by chance, with each limit in the more popular group', () => {
    const groups = group('mixed');

    expect(groups.map(({ rarity }) => rarity)).toEqual(['popular', 'rare', 'veryRare']);
    expect(groups[0].resources).toEqual(expect.arrayContaining(['coal', 'iron']));
    expect(groups[1].resources).toEqual(expect.arrayContaining(['quartz', 'gold']));
    expect(groups[2].resources).toEqual(['diamond']);
    expect(groups.flatMap(({ resources }) => resources)).toHaveLength(5);
  });

  it('counts a resource placed by hand as popular', () => {
    expect(group('placed')).toEqual([{ rarity: 'popular', resources: ['coal', 'gold'] }]);
  });

  it('leaves out empty groups', () => {
    expect(group(LEVEL_IDS[2])).toEqual([{ rarity: 'popular', resources: ['coal'] }]);
  });
});
