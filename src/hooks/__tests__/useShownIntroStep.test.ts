import { usePathname } from 'expo-router';

import { INTRO_STEPS, type IntroStepId } from '@/constants/introSteps';
// The mocks make it a plain function, so it is called without rendering
import { useShownIntroStep as readShownStep } from '@/hooks/useShownIntroStep';

const mockState = {
  index: null as number | null,
  isMoving: false,
  detour: null as { path: string; offset: number } | null,
};

jest.mock('expo-router', () => ({ usePathname: jest.fn() }));
jest.mock('@/store', () => ({
  useIntroStore: (selector: (state: typeof mockState) => unknown) => selector(mockState),
}));

const indexOf = (id: IntroStepId) => INTRO_STEPS.findIndex((step) => step.id === id);

const show = (pathname: string, state: Partial<typeof mockState>) => {
  Object.assign(mockState, { index: null, isMoving: false, detour: null }, state);
  jest.mocked(usePathname).mockReturnValue(pathname);
  return readShownStep();
};

describe('useShownIntroStep', () => {
  it('shows nothing without a tour', () => {
    expect(show('/', {}).step).toBeNull();
  });

  it('shows the step of the tour on its screen', () => {
    const shown = show('/shop', { index: indexOf('shopBoats') });

    expect(shown).toMatchObject({ paused: false, step: { id: 'shopBoats' } });
  });

  it('does not pause while the screen of the step is opening', () => {
    const shown = show('/play', { index: indexOf('shopBoats'), isMoving: true });

    expect(shown).toMatchObject({ paused: false, step: { id: 'shopBoats' } });
  });

  it('explains another screen while paused', () => {
    const shown = show('/play', { index: indexOf('shopBoats') });

    expect(shown).toMatchObject({ paused: true, isLast: false, step: { id: 'dive' } });
  });

  it('marks the last step of the other screen', () => {
    const detour = { path: '/play', offset: 2 };
    const shown = show('/play', { index: indexOf('shopBoats'), detour });

    expect(shown).toMatchObject({ isLast: true, step: { id: 'inventory' } });
  });

  it('hides the card once the other screen is explained', () => {
    const detour = { path: '/play', offset: 3 };

    expect(show('/play', { index: indexOf('shopBoats'), detour }).step).toBeNull();
  });

  it('shows nothing on a screen without steps', () => {
    expect(show('/levels', { index: indexOf('dive') }).step).toBeNull();
  });
});
