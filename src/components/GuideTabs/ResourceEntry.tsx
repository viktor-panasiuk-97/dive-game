import { useTranslation } from 'react-i18next';

import { type Resource, RESOURCES } from '@/constants/resources';
import { getResourceSheet } from '@/utils/getResourceSheet';
import { getShallowestFind } from '@/utils/getShallowestFind';
import { GuideEntry } from './GuideEntry';

type ResourceEntryProps = {
  resource: Resource;
  /** For overlays, so nothing behind shows through. */
  solid?: boolean;
};

export function ResourceEntry({ resource, solid }: ResourceEntryProps) {
  const { t } = useTranslation();
  const { heapColumn, price } = RESOURCES[resource];
  const { levelId, depth } = getShallowestFind(resource);

  return (
    <GuideEntry
      icon={{ sheet: getResourceSheet(resource), column: heapColumn }}
      name={t(`resourceNames.${resource}`)}
      stats={[
        {
          text: t('guide.price', { value: price }),
          accessibilityLabel: t('guide.priceLabel', { value: price }),
        },
        t('guide.minDepth', { value: depth, level: t(`levels.${levelId}.name`) }),
      ]}
      solid={solid}
    />
  );
}
