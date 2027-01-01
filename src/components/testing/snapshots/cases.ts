import type { ParseKeys } from 'i18next';

export type SnapshotCase = {
  press?: readonly ParseKeys[]; // labels pressed one by one before the screenshot
  scroll?: readonly [x: 0 | 1, y: 0 | 1]; // scrolled to the end before the screenshot
  portrait?: true; // shown only while the window is portrait
};

export const SNAPSHOT_CASES = {
  home: {},
  'home-intro-offer': {},
  'home-dive-offer': {},
  'home-tour': {},
  'ota-update': {},
  play: {},
  'play-income': {},
  'play-continue': { press: ['menu.dive'] },
  levels: {},
  'levels-scrolled': { scroll: [1, 0] },
  'shop-boats': {},
  'shop-submarines': { press: ['shop.tabs.submarines'] },
  'shop-items': { press: ['shop.tabs.items'] },
  'inventory-submarines': {},
  'inventory-boats': { press: ['shop.tabs.boats'] },
  'inventory-items': { press: ['shop.tabs.items'] },
  'move-amount': {},
  'upgrade-submarine': {},
  'upgrade-submarine-maxed': {},
  'upgrade-boat': {},
  'settings-general': {},
  'settings-sounds': { press: ['settings.tabs.sounds'] },
  'settings-graphics': { press: ['settings.tabs.graphics'] },
  'settings-graphics-custom': { press: ['settings.tabs.graphics'] },
  'guide-resources': {},
  'guide-ground': { press: ['guide.tabs.ground'] },
  'guide-levels': { press: ['guide.tabs.levels'] },
  'guide-submarine': { press: ['guide.tabs.submarine'] },
  about: {},
  'game-over': {},
  'game-over-paid': {},
  'leave-dive': {},
  'leave-dive-no-reward': {},
  loader: {},
  'rotate-device': { portrait: true },
} as const satisfies Record<string, SnapshotCase>;

export type CaseName = keyof typeof SNAPSHOT_CASES;
