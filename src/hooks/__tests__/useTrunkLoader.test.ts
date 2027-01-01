import { SHOP_ITEMS } from '@/constants/shopItems';
// The mocks make it a plain function, so it is called without rendering
import { useTrunkLoader as readLoader } from '@/hooks/useTrunkLoader';

const mockState = {
  selectedBoat: 'minnow',
  boatUpgrades: {},
  items: {} as Record<string, number>,
  boatItems: {} as Record<string, Record<string, number>>,
  loadItem: jest.fn(),
  unloadItem: jest.fn(),
};

jest.mock('@/store', () => ({
  useInventoryStore: (selector: (state: typeof mockState) => unknown) => selector(mockState),
}));

const { weight } = SHOP_ITEMS.dynamite;
const fitting = () => Math.floor(readLoader().capacity / weight);

describe('useTrunkLoader', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockState.items = {};
    mockState.boatItems = {};
  });

  it('has room for some dynamite in the starting boat', () => {
    expect(fitting()).toBeGreaterThan(1);
  });

  it('lets only as many items into the trunk as fit', () => {
    mockState.items = { dynamite: 1000 };

    expect(readLoader().movableCount('dynamite', 'inventory')).toBe(fitting());
  });

  it('lets a smaller stack into the trunk whole', () => {
    mockState.items = { dynamite: 1 };

    expect(readLoader().movableCount('dynamite', 'inventory')).toBe(1);
  });

  it('lets nothing into a full trunk', () => {
    mockState.items = { dynamite: 5 };
    mockState.boatItems = { minnow: { dynamite: fitting() } };

    expect(readLoader().movableCount('dynamite', 'inventory')).toBe(0);
    expect(readLoader().stored[0]).toMatchObject({ item: 'dynamite', fits: false });
  });

  it('lets the whole stack out of the trunk', () => {
    mockState.boatItems = { minnow: { dynamite: 4 } };

    expect(readLoader().movableCount('dynamite', 'trunk')).toBe(4);
  });

  it('moves items to the other side', () => {
    readLoader().moveItems('dynamite', 'inventory', 2);
    expect(mockState.loadItem).toHaveBeenCalledWith('minnow', 'dynamite', 2);

    readLoader().moveItems('dynamite', 'trunk', 3);
    expect(mockState.unloadItem).toHaveBeenCalledWith('minnow', 'dynamite', 3);
  });
});
