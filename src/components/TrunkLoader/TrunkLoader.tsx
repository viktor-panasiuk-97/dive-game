import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { useTrunkLoader } from '@/hooks/useTrunkLoader';
import { ItemColumn } from './ItemColumn';
import { ItemRow } from './ItemRow';

export function TrunkLoader() {
  const { t } = useTranslation();
  const { load, capacity, stored, loaded, loadItem, unloadItem } = useTrunkLoader();

  return (
    <View style={styles.root}>
      <ItemColumn title={t('inventory.title')}>
        {stored.map(({ item, count, fits }) => (
          <ItemRow
            key={item}
            item={item}
            count={count}
            sign="+"
            actionLabel={t('inventory.toTrunk')}
            disabled={!fits}
            onPress={() => loadItem(item)}
          />
        ))}
      </ItemColumn>
      <ItemColumn title={t('inventory.trunkLoad', { load, capacity })}>
        {loaded.map(({ item, count }) => (
          <ItemRow
            key={item}
            item={item}
            count={count}
            sign="−"
            actionLabel={t('inventory.toInventory')}
            onPress={() => unloadItem(item)}
          />
        ))}
      </ItemColumn>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    flexDirection: 'row',
    gap: 24, // dp
  },
});
