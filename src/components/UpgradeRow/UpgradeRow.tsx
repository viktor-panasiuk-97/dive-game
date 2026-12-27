import { Sprite } from '@engine/ui/Sprite/Sprite';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import coin from '@assets/images/ui/credits.webp';
import { Button } from '@/components/Button';
import { PlusSign } from '@/components/PlusSign';
import { UpgradeProgress } from '@/components/UpgradeProgress';
import { ValueChange } from '@/components/ValueChange';
import { MODULE_COLUMNS, MODULE_SHEET } from '@/constants/moduleSheet';
import type { Submarine } from '@/constants/submarines';
import type { UpgradeModule } from '@/constants/upgrades';
import { useUpgrade } from '@/hooks/useUpgrade';

const ICON_SCALE = 0.88; // dp per sheet px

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
      <UpgradeProgress level={level} maxLevel={maxLevel} />
      <View style={styles.icon}>
        <Sprite sheet={MODULE_SHEET} column={MODULE_COLUMNS[module]} scale={ICON_SCALE} />
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{t(`inventory.modules.${module}`)}</Text>
        <Text style={styles.description}>{t(`inventory.descriptions.${module}`)}</Text>
        <ValueChange
          current={current}
          next={next ? t(`inventory.values.${module}`, { value: next.value }) : undefined}
        />
      </View>
      {next ? (
        <Button
          title={String(next.price)}
          leading={<PlusSign />}
          icon={coin}
          accessibilityLabel={t('inventory.upgradeLabel', { price: next.price })}
          onPress={upgrade}
          disabled={!affordable}
          variant="filled"
          size="small"
        />
      ) : (
        <Text style={[styles.name, styles.maxLevel]}>{t('inventory.maxLevel')}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12, // dp
    paddingTop: 5, // dp, the progress line
    paddingRight: 8, // dp
    backgroundColor: 'rgba(36, 112, 163, 0.4)',
  },
  icon: {
    padding: 4, // dp
  },
  info: {
    flex: 1,
    minWidth: 0,
    paddingRight: 4, // dp
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  description: {
    fontSize: 12,
    color: '#ffffff',
  },
  maxLevel: {
    alignSelf: 'flex-end',
    marginBottom: 8, // dp
  },
});
