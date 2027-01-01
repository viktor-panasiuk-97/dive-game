import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import { ResourceButton } from '@/components/ResourceTooltip';
import type { Resource } from '@/constants/resources';
import type { Rarity } from '@/utils/getLevelResources';

export const ROW_HEIGHT = 28; // dp

type ResourceRowProps = {
  rarity: Rarity;
  resources: Resource[];
};

export function ResourceRow({ rarity, resources }: ResourceRowProps) {
  const { t } = useTranslation();

  return (
    <View style={styles.root}>
      <Text numberOfLines={1} style={styles.title}>
        {t(`levels.rarity.${rarity}`)}
      </Text>
      <View style={styles.icons}>
        {resources.map((resource) => (
          <ResourceButton key={resource} resource={resource} size={ROW_HEIGHT} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6, // dp
  },
  title: {
    width: 80, // dp
    fontSize: 11,
    color: '#ffffff',
  },
  icons: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 2, // dp
  },
});
