// The mocks make it a plain function, so it is called without rendering
import { useMechanic as readMechanic } from '@/hooks/useMechanic';
import { getSubmarineModules } from '@/utils/getSubmarineModules';

let mockVisit: unknown = null;

const mockInventory = {
  selectedSubmarine: 'shrimp',
  conditions: {} as Record<string, number>,
  upgrades: {},
  setCondition: jest.fn(),
};
const mockProfile = { credits: 1000, spendCredits: jest.fn() };
const mockSaves = {
  snapshots: {} as { regular?: { submarine: string; health: number } },
  setSnapshot: jest.fn(),
};

jest.mock('react', () => ({
  useState: () => [
    mockVisit,
    (visit: unknown) => {
      mockVisit = visit;
    },
  ],
}));
jest.mock('@/store', () => ({
  useInventoryStore: Object.assign(
    (selector: (state: typeof mockInventory) => unknown) => selector(mockInventory),
    { getState: () => mockInventory },
  ),
  useProfileStore: (selector: (state: typeof mockProfile) => unknown) => selector(mockProfile),
  useSaveStore: { getState: () => mockSaves },
}));

const dive = jest.fn();

describe('useMechanic', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockVisit = null;
    mockInventory.conditions = { shrimp: 0.33 };
    mockProfile.credits = 1000;
    mockProfile.spendCredits.mockReturnValue(true);
    mockSaves.snapshots = {};
  });

  it.each([
    ['the hull is full', 'level_1', 1],
    ['it is the introduction dive', 'intro', 0.33],
  ] as const)('dives right away when %s', (_, levelId, condition) => {
    mockInventory.conditions = { shrimp: condition };

    readMechanic().request(levelId, dive);

    expect(dive).toHaveBeenCalled();
    expect(readMechanic().asks).toBe(false);
  });

  it('asks before diving with a damaged hull', () => {
    readMechanic().request('level_1', dive);

    expect(dive).not.toHaveBeenCalled();
    expect(readMechanic()).toMatchObject({ asks: true, divesAfter: true });
  });

  it('dives without paying when the repair is skipped', () => {
    readMechanic().request('level_1', dive);

    readMechanic().skip();

    expect(dive).toHaveBeenCalled();
    expect(mockProfile.spendCredits).not.toHaveBeenCalled();
    expect(mockInventory.setCondition).not.toHaveBeenCalled();
  });

  it('dives and repairs for the price', () => {
    readMechanic().request('level_1', dive);
    const { price, repair } = readMechanic();

    repair();

    expect(dive).toHaveBeenCalled();
    expect(mockProfile.spendCredits).toHaveBeenCalledWith(price);
    expect(mockInventory.setCondition).toHaveBeenCalledWith('shrimp', 1);
  });

  it('keeps the damage when the credits are not enough', () => {
    mockProfile.spendCredits.mockReturnValue(false);
    readMechanic().open('shrimp');

    readMechanic().repair();

    expect(mockInventory.setCondition).not.toHaveBeenCalled();
    expect(mockSaves.setSnapshot).not.toHaveBeenCalled();
  });

  it('counts the cargo value and the level price in what is affordable', () => {
    mockProfile.credits = 0;

    readMechanic().request('level_1', dive);
    expect(readMechanic().affordable).toBe(false);

    readMechanic().request('level_1', dive, 100_000);
    expect(readMechanic().affordable).toBe(true);
  });

  it('repairs the saved dive of the submarine repaired in the garage', () => {
    mockSaves.snapshots = { regular: { submarine: 'shrimp', health: 10 } };
    readMechanic().open('shrimp');

    readMechanic().repair();

    expect(mockSaves.setSnapshot).toHaveBeenCalledWith('regular', {
      submarine: 'shrimp',
      health: getSubmarineModules('shrimp').body,
    });
  });

  it('leaves the saved dive of another submarine alone', () => {
    mockSaves.snapshots = { regular: { submarine: 'manta', health: 10 } };
    readMechanic().open('shrimp');

    readMechanic().repair();

    expect(mockSaves.setSnapshot).not.toHaveBeenCalled();
  });
});
