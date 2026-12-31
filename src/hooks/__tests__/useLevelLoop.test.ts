import { LEVELS } from '@/constants/levels';
import { LEVEL_CHARS } from '@/game/chars';
// The mocks make it a plain function, so it is called without rendering
import { useLevelLoop as readLoop } from '@/hooks/useLevelLoop';

jest.mock('react', () => ({ useState: (initial: () => unknown) => [initial()] }));
jest.mock('@/store', () => ({
  useSaveStore: {
    getState: () => ({ snapshots: { regular: { boat: 'saved', submarine: 'saved' } } }),
  },
  useInventoryStore: {
    getState: () => ({
      selectedBoat: 'other',
      selectedSubmarine: 'manta',
      upgrades: {},
      boatUpgrades: {},
      boatItems: { minnow: { burrRepairBox: 1 } },
    }),
  },
}));

describe('useLevelLoop', () => {
  it('starts the introduction dive on its own map with starter gear', () => {
    const { loop, boat } = readLoop('intro');
    const { entities } = loop;

    expect(boat).toBe('minnow');
    expect(entities.submarine.id).toBe('shrimp');
    expect(entities.boat.items).toEqual({});
    expect(
      entities.map.map((row) =>
        row
          .replaceAll(LEVEL_CHARS.decor, LEVEL_CHARS.water)
          .replaceAll(LEVEL_CHARS.decorRight, LEVEL_CHARS.water),
      ),
    ).toEqual(LEVELS.intro.map);
  });
});
