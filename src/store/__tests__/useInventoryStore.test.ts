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

  it('is moved in a stack both ways', () => {
    state().addItems('dynamite', 5);

    state().loadItem('minnow', 'dynamite', 4);
    state().unloadItem('minnow', 'dynamite', 3);

    expect(state().items.dynamite).toBe(4);
    expect(state().boatItems.minnow?.dynamite).toBe(1);
  });

  it('is not moved when the stack is bigger than what there is', () => {
    state().addItems('dynamite', 2);

    state().loadItem('minnow', 'dynamite', 3);
    state().unloadItem('minnow', 'dynamite', 1);

    expect(state().items.dynamite).toBe(2);
    expect(state().boatItems).toEqual({});
  });

  it('is not loaded without any in the store', () => {
    state().loadItem('minnow', 'dynamite');

    expect(state().boatItems).toEqual({});
  });
});

describe('submarine condition', () => {
  beforeEach(() => useInventoryStore.setState({ conditions: {} }));

  it('is kept for each submarine apart', () => {
    state().setCondition('shrimp', 0.5);
    state().setCondition('manta', 0.8);
    state().setCondition('shrimp', 1);

    expect(state().conditions).toEqual({ shrimp: 1, manta: 0.8 });
  });
});
