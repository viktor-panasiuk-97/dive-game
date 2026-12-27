import type { SpriteSheet } from '@engine/ui/Sprite/Sprite';

import type { UpgradeModule } from './upgrades';

export const MODULE_SHEET: SpriteSheet = {
  source: require('@assets/images/ui/upgrade_modules.webp'),
  width: 800,
  height: 100,
  cellWidth: 100,
};
export const MODULE_COLUMNS: Record<UpgradeModule, number> = {
  engine: 0,
  body: 1,
  trunk: 2,
  gasoline: 3,
  air: 4,
  drill: 5,
  burr: 6,
  radar: 7,
};
