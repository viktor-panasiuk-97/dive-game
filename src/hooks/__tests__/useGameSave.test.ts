// The mocks make it a plain function, so it is called without rendering
import { useGameSave as readSave } from '@/hooks/useGameSave';

const mockSaves = { snapshots: {}, setSnapshot: jest.fn(), clearSnapshot: jest.fn() };
const mockInventory = {
  boatItems: { minnow: { burrRepairBox: 1 } },
  setBoatItems: jest.fn(),
  setCondition: jest.fn(),
};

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

const createSave = (levelId: string, health = 10) => {
  const entities = {
    levelId,
    health,
    modules: { body: 100 },
    submarine: { id: 'shrimp' },
    boat: { items: {} },
  };
  const loop = { entities };

  const { save } = readSave(loop as unknown as Parameters<typeof readSave>[0], 'minnow');

  return { entities, save };
};

const save = (levelId: string) => createSave(levelId).save();

describe('useGameSave', () => {
  beforeEach(() => jest.clearAllMocks());

  it('leaves the saved dive and the inventory alone in the introduction dive', () => {
    save('intro');

    expect(mockSaves.setSnapshot).not.toHaveBeenCalled();
    expect(mockSaves.clearSnapshot).not.toHaveBeenCalled();
    expect(mockInventory.setBoatItems).not.toHaveBeenCalled();
    expect(mockInventory.setCondition).not.toHaveBeenCalled();
  });

  it('saves a regular dive', () => {
    save('level_1');

    expect(mockSaves.setSnapshot).toHaveBeenCalled();
    expect(mockInventory.setBoatItems).toHaveBeenCalledWith('minnow', {});
    expect(mockInventory.setCondition).toHaveBeenCalledWith('shrimp', 0.33);
  });

  it('saves the share of the hull left', () => {
    createSave('level_1', 80).save();

    expect(mockInventory.setCondition).toHaveBeenCalledWith('shrimp', 0.8);
  });

  it('saves the condition again only after the health changes', () => {
    const dive = createSave('level_1', 80);

    dive.save();
    dive.save();
    expect(mockInventory.setCondition).toHaveBeenCalledTimes(1);

    dive.entities.health = 50;
    dive.save();
    expect(mockInventory.setCondition).toHaveBeenLastCalledWith('shrimp', 0.5);
  });
});
