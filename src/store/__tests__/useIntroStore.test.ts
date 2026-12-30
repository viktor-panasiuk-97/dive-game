import { useIntroStore } from '@/store/useIntroStore';

const state = () => useIntroStore.getState();

describe('useIntroStore', () => {
  beforeEach(() => state().goTo(null));

  it('has no tour at first', () => {
    expect(state().index).toBeNull();
  });

  it('waits for the screen of a step until it arrives', () => {
    state().goTo(1, true);
    expect(state()).toMatchObject({ index: 1, isMoving: true });

    state().arrive();
    expect(state()).toMatchObject({ index: 1, isMoving: false });
  });

  it('forgets the detour on the next step', () => {
    state().setDetour('/play', 2);
    state().goTo(3);

    expect(state().detour).toBeNull();
  });
});
