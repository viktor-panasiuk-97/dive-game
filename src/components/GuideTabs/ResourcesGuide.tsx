import { useTranslation } from 'react-i18next';

import { RESOURCE_NAMES, RESOURCES } from '@/constants/resources';
import { getResourceSheet } from '@/utils/getResourceSheet';
import { getShallowestFind } from '@/utils/getShallowestFind';
import { GuideEntry } from './GuideEntry';
import { GuideList } from './GuideList';

export function ResourcesGuide() {
  const { t } = useTranslation();

  return (
    <GuideList>
      {RESOURCE_NAMES.map((resource) => {
        const { heapColumn, price } = RESOURCES[resource];
        const { levelId, depth } = getShallowestFind(resource);

        return (
          <GuideEntry
            key={resource}
            icon={{ sheet: getResourceSheet(resource), column: heapColumn }}
            name={t(`resourceNames.${resource}`)}
            stats={[
              {
                text: t('guide.price', { value: price }),
                accessibilityLabel: t('guide.priceLabel', { value: price }),
              },
              t('guide.minDepth', { value: depth, level: t(`levels.${levelId}.name`) }),
            ]}
          />
        );
      })}
    </GuideList>
  );
}
