import level from '@assets/levels/level_1.json';
import { useTranslation } from 'react-i18next';

import { RESOURCE_NAMES, RESOURCES } from '@/constants/resources';
import { getResourceDepth } from '@/utils/getResourceDepth';
import { getResourceSheet } from '@/utils/getResourceSheet';
import { GuideEntry } from './GuideEntry';
import { GuideList } from './GuideList';

export function ResourcesGuide() {
  const { t } = useTranslation();

  return (
    <GuideList>
      {RESOURCE_NAMES.map((resource) => {
        const { heapColumn, price, minDepth } = RESOURCES[resource];

        return (
          <GuideEntry
            key={resource}
            icon={{ sheet: getResourceSheet(resource), column: heapColumn }}
            name={t(`resourceNames.${resource}`)}
            stats={[
              t('guide.price', { value: price }),
              t('guide.minDepth', { value: getResourceDepth(level.map, minDepth) }),
            ]}
          />
        );
      })}
    </GuideList>
  );
}
