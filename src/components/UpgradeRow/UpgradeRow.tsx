import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import coin from '@assets/images/ui/credits.webp';
import { Button } from '@/components/Button';
import type { Submarine } from '@/constants/submarines';
import type { UpgradeModule } from '@/constants/upgrades';
import { useUpgrade } from '@/hooks/useUpgrade';

type UpgradeRowProps = {
  submarine: Submarine;
  module: UpgradeModule;
};

export function UpgradeRow({ submarine, module }: UpgradeRowProps) {
  const { t } = useTranslation();
  const { level, maxLevel, value, next, affordable, upgrade } = useUpgrade(submarine, module);
  const current = t(`inventory.values.${module}`, { value });

  return (
    <View style={styles.root}>
      <View style={styles.info}>
        <Text style={styles.name}>{t(`inventory.modules.${module}`)}</Text>
        <Text style={styles.text}>{t('inventory.level', { level, maxLevel })}</Text>
        <Text style={styles.text}>
          {next
            ? `${current} → ${t(`inventory.values.${module}`, { value: next.value })}`
            : current}
        </Text>
      </View>
      {next ? (
        <Button
          title={t('inventory.upgrade', { price: next.price })}
          icon={coin}
          accessibilityLabel={t('inventory.upgradeLabel', { price: next.price })}
          onPress={upgrade}
          disabled={!affordable}
          variant="filled"
        />
      ) : (
        <Text style={styles.name}>{t('inventory.maxLevel')}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12, // dp
    padding: 12, // dp
    borderRadius: 12, // dp
    backgroundColor: '#d9e6f2',
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  text: {
    fontSize: 14,
  },
});
