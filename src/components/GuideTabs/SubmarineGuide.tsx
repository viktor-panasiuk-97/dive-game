import { useTranslation } from 'react-i18next';

import type { SpriteSheet } from '@engine/ui/Sprite/Sprite';

import star from '@assets/images/ui/milestone.webp';
import { MODULE_COLUMNS, MODULE_SHEET } from '@/constants/moduleSheet';
import { REPAIR_ITEM_IDS, SHOP_ITEMS } from '@/constants/shopItems';
import { SUBMARINE_IDS, SUBMARINES } from '@/constants/submarines';
import { UPGRADES } from '@/constants/upgrades';
import { getMilestones } from '@/utils/getMilestones';
import { getModuleStats } from '@/utils/getModuleStats';
import { GuideEntry } from './GuideEntry';
import { GuideList } from './GuideList';

const STAR_SHEET: SpriteSheet = { source: star, width: 64, height: 64 };
const [FIRST_SUBMARINE] = SUBMARINE_IDS;
const MILESTONES = getMilestones(UPGRADES[FIRST_SUBMARINE].engine);

export function SubmarineGuide() {
  const { t } = useTranslation();

  /** What each submarine's module gives, from the bought one to the max level. */
  const getRanges = (module: 'body' | 'radar', stat: 'maxDepth' | 'value') =>
    SUBMARINE_IDS.map((submarine) =>
      t('guide.range', {
        name: SUBMARINES[submarine].name,
        min: getModuleStats(submarine, module, 0)[stat],
        max: getModuleStats(submarine, module, UPGRADES[submarine][module].length)[stat],
      }),
    );

  return (
    <GuideList>
      <GuideEntry
        icon={{ sheet: MODULE_SHEET, column: MODULE_COLUMNS.body }}
        name={t('guide.depth.name')}
        description={t('guide.depth.description')}
        stats={getRanges('body', 'maxDepth')}
      />
      <GuideEntry
        icon={{ sheet: MODULE_SHEET, column: MODULE_COLUMNS.radar }}
        name={t('guide.radar.name')}
        description={t('guide.radar.description')}
        stats={getRanges('radar', 'value')}
      />
      <GuideEntry
        icon={{ sheet: MODULE_SHEET, column: MODULE_COLUMNS.burr }}
        name={t('guide.heat.name')}
        description={t('guide.heat.description')}
        stats={[]}
      />
      <GuideEntry
        icon={{ sheet: MODULE_SHEET, column: MODULE_COLUMNS.drill }}
        name={t('guide.repair.name')}
        description={t('guide.repair.description')}
        stats={REPAIR_ITEM_IDS.map((item) => {
          const values = { name: t(`shop.items.${item}.title`), value: SHOP_ITEMS[item].price };

          return {
            text: t('guide.itemPrice', values),
            accessibilityLabel: t('guide.itemPriceLabel', values),
          };
        })}
      />
      <GuideEntry
        icon={{ sheet: STAR_SHEET }}
        name={t('guide.milestones.name')}
        description={t('guide.milestones.description')}
        stats={[t('guide.milestones.stat', { levels: MILESTONES.join(', ') })]}
      />
    </GuideList>
  );
}
