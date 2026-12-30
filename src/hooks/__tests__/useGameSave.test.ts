// The mocks make it a plain function, so it is called without rendering
import { useGameSave as readSave } from '@/hooks/useGameSave';

const mockSaves = { snapshots: {}, setSnapshot: jest.fn(), clearSnapshot: jest.fn() };
const mockInventory = { boatItems: { minnow: { burrRepairBox: 1 } }, setBoatItems: jest.fn() };

jest.mock('react', () => ({
  useRef: (current: unknown) => ({ current }),
  useCallback: (callback: unknown) => callback,
  useEffect: () => {},
}));
jest.mock('@/game/snapshot', () => ({ createSnapshot: () => ({}) }));
jest.mock('@/utils/isGameOver', () => ({ isGameOver: () => false }));
jest.mock('@/store', () => ({
  useSaveStore: { getState: () => mockSaves },
  useInventoryStore: { getState: () => mockInventory },
}));

const save = (levelId: string) => {
  const loop = { entities: { levelId, boat: { items: {} } } };

  readSave(loop as unknown as Parameters<typeof readSave>[0], 'minnow').save();
};

describe('useGameSave', () => {
  beforeEach(() => jest.clearAllMocks());

  it('leaves the saved dive and the inventory alone in the introduction dive', () => {
    save('intro');

    expect(mockSaves.setSnapshot).not.toHaveBeenCalled();
    expect(mockSaves.clearSnapshot).not.toHaveBeenCalled();
    expect(mockInventory.setBoatItems).not.toHaveBeenCalled();
  });

  it('saves a regular dive', () => {
    save('level_1');

    expect(mockSaves.setSnapshot).toHaveBeenCalled();
    expect(mockInventory.setBoatItems).toHaveBeenCalledWith('minnow', {});
  });
});
