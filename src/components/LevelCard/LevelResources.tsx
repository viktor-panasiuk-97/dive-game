import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { FittedSprite } from '@engine/ui/Sprite/FittedSprite';

import type { LevelId } from '@/constants/levels';
import { RESOURCES } from '@/constants/resources';
import { getLevelResources } from '@/utils/getLevelResources';
import { getResourceSheet } from '@/utils/getResourceSheet';

const ICON_SIZE = 28; // dp

type LevelResourcesProps = {
  levelId: LevelId;
};

/** Icons of everything that can be mined in the level. */
export function LevelResources({ levelId }: LevelResourcesProps) {
  const { t } = useTranslation();
  const resources = getLevelResources(levelId);

  return (
    <View
      accessible
      accessibilityLabel={resources.map((resource) => t(`resourceNames.${resource}`)).join(', ')}
      style={styles.root}
    >
      {resources.map((resource) => (
        <FittedSprite
          key={resource}
          icon={{ sheet: getResourceSheet(resource), column: RESOURCES[resource].heapColumn }}
          size={ICON_SIZE}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignContent: 'center',
    minHeight: ICON_SIZE * 2 + 4, // two rows, so the cards line up
    gap: 4, // dp
  },
});
