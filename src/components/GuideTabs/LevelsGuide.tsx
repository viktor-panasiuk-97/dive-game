import { useTranslation } from 'react-i18next';

import type { SpriteSheet } from '@engine/ui/Sprite/Sprite';

import coin from '@assets/images/ui/credits.webp';
import { LevelResources } from '@/components/LevelCard';
import { LEVEL_IDS, type LevelId, LEVELS } from '@/constants/levels';
import { FULL_GROUND_TILE, getGroundSheet } from '@/utils/getGroundSheet';
import type { GroundType } from '@/utils/getGroundType';
import { GuideEntry } from './GuideEntry';
import { GuideList } from './GuideList';

const COIN_SHEET: SpriteSheet = { source: coin, width: 50, height: 50 };

/** The ground each level is named after. */
const LEVEL_GROUNDS: Record<LevelId, GroundType> = {
  intro: 'sand',
  level_1: 'sand',
  level_2: 'gravel',
  level_3: 'clay',
  level_4: 'stone',
  level_5: 'basalt',
};

export function LevelsGuide() {
  const { t } = useTranslation();

  return (
    <GuideList>
      <GuideEntry
        icon={{ sheet: COIN_SHEET }}
        name={t('guide.fee.name')}
        description={t('guide.fee.description')}
        stats={[]}
      />
      {LEVEL_IDS.map((levelId) => {
        const { price } = LEVELS[levelId];

        return (
          <GuideEntry
            key={levelId}
            icon={{
              sheet: getGroundSheet(LEVEL_GROUNDS[levelId]),
              column: FULL_GROUND_TILE,
              row: FULL_GROUND_TILE,
            }}
            name={t(`levels.${levelId}.name`)}
            description={t(`levels.${levelId}.description`)}
            stats={[
              price > 0
                ? {
                    text: t('levels.price', { value: price }),
                    accessibilityLabel: t('levels.priceLabel', { value: price }),
                  }
                : t('levels.free'),
            ]}
          >
            <LevelResources levelId={levelId} />
          </GuideEntry>
        );
      })}
    </GuideList>
  );
}
