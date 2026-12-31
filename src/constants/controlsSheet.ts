import type { SpriteSheet } from '@engine/ui/Sprite/Sprite';

export const CONTROLS_SHEET: SpriteSheet = {
  source: require('@assets/images/ui/controls.webp'),
  width: 2940,
  height: 420,
  cellWidth: 420,
};
export const CONTROLS_COLUMNS = {
  home: 0,
  back: 1,
  radar: 2,
  speedUp: 3,
  padBase: 4,
  padKnob: 5,
  dynamite: 6,
};
