import { useInventoryStore } from '@/store/useInventoryStore';

jest.mock('@/store/storage', () => ({
  persistStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
}));

const state = () => useInventoryStore.getState();

describe('dynamite in the inventory', () => {
  beforeEach(() => useInventoryStore.setState({ items: {}, boatItems: {} }));

  it('is bought into the store and loaded into the boat by hand', () => {
    state().addItems('dynamite', 2);
    expect(state().boatItems).toEqual({});

    state().loadItem('minnow', 'dynamite');

    expect(state().items.dynamite).toBe(1);
    expect(state().boatItems.minnow?.dynamite).toBe(1);
  });

  it('is not loaded without any in the store', () => {
    state().loadItem('minnow', 'dynamite');

    expect(state().boatItems).toEqual({});
  });
});
