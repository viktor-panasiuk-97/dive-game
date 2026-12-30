export type IntroPath = '/' | '/play' | '/shop' | '/inventory' | '/settings' | '/guide';

type IntroStepConfig = {
  id: string;
  /** Screen the step is shown on. */
  path: IntroPath;
  /** Tab the step opens and points at. */
  tab?: string;
};

/** The tour in the order it goes. */
export const INTRO_STEPS = [
  { id: 'play', path: '/' },
  { id: 'dive', path: '/play' },
  { id: 'shop', path: '/play' },
  { id: 'shopBoats', path: '/shop', tab: 'boats' },
  { id: 'shopSubmarines', path: '/shop', tab: 'submarines' },
  { id: 'shopItems', path: '/shop', tab: 'items' },
  { id: 'inventory', path: '/play' },
  { id: 'garageSubmarines', path: '/inventory', tab: 'submarines' },
  { id: 'garageBoats', path: '/inventory', tab: 'boats' },
  { id: 'garageItems', path: '/inventory', tab: 'items' },
  { id: 'settings', path: '/' },
  { id: 'settingsGeneral', path: '/settings', tab: 'general' },
  { id: 'settingsSounds', path: '/settings', tab: 'sounds' },
  { id: 'settingsGraphics', path: '/settings', tab: 'graphics' },
  { id: 'guide', path: '/' },
  { id: 'guideResources', path: '/guide', tab: 'resources' },
  { id: 'guideGround', path: '/guide', tab: 'ground' },
  { id: 'guideLevels', path: '/guide', tab: 'levels' },
  { id: 'guideSubmarine', path: '/guide', tab: 'submarine' },
  { id: 'about', path: '/' },
  { id: 'exit', path: '/' },
] as const satisfies readonly IntroStepConfig[];

export type IntroStepId = (typeof INTRO_STEPS)[number]['id'];
