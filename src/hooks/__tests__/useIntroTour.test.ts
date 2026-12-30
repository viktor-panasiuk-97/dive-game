import { router } from 'expo-router';

import { INTRO_STEPS } from '@/constants/introSteps';
// The mocks make it a plain function, so it is called without rendering
import { useIntroTour as readTour } from '@/hooks/useIntroTour';
import { useIntroStore } from '@/store/useIntroStore';

const mockShown = { paused: false, isLast: false, pathname: '/', offset: 0, step: null };

jest.mock('react', () => ({ ...jest.requireActual('react'), useEffect: () => {} }));
jest.mock('expo-router', () => ({ router: { push: jest.fn(), dismissTo: jest.fn() } }));
jest.mock('@/hooks/useShownIntroStep', () => ({
  useShownIntroStep: () => ({ ...mockShown, tourStep: null }),
}));
jest.mock('@/store', () => {
  const { useIntroStore: store } = jest.requireActual('@/store/useIntroStore');

  return {
    useIntroStore: (selector: (state: unknown) => unknown) => selector(store.getState()),
    useSettingsStore: (selector: (state: unknown) => unknown) => selector({}),
  };
});

describe('useIntroTour dive offer', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useIntroStore.setState({ index: INTRO_STEPS.length - 1, offersDive: false });
    mockShown.isLast = true;
  });

  it('offers the dive after the last step', () => {
    readTour().next();

    expect(readTour().offersDive).toBe(true);
  });

  it('does not offer it when the tour is skipped', () => {
    readTour().stop();

    expect(readTour().offersDive).toBe(false);
  });

  it('opens the introduction dive when accepted', () => {
    readTour().next();
    readTour().acceptDive();

    expect(readTour().offersDive).toBe(false);
    expect(router.push).toHaveBeenCalledWith({ pathname: '/game', params: { level: 'intro' } });
  });

  it('only closes the offer when declined', () => {
    readTour().next();
    readTour().declineDive();

    expect(readTour().offersDive).toBe(false);
    expect(router.push).not.toHaveBeenCalled();
  });
});
