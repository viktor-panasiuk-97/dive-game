import { INTRO_STEPS } from '@/constants/introSteps';
import en from '@/i18n/locales/en.json';
import uk from '@/i18n/locales/uk.json';

const ids = INTRO_STEPS.map((step) => step.id);

describe('INTRO_STEPS', () => {
  it('has unique ids', () => {
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each([
    ['en', en],
    ['uk', uk],
  ])('has a %s message for every step and no extra ones', (_, locale) => {
    expect(Object.keys(locale.intro.steps).sort()).toEqual([...ids].sort());
  });

  it('starts and ends on the main menu', () => {
    expect(INTRO_STEPS[0].path).toBe('/');
    expect(INTRO_STEPS[INTRO_STEPS.length - 1].path).toBe('/');
  });
});
