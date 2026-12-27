import { Sprite } from '@engine/ui/Sprite/Sprite';
import { useTranslation } from 'react-i18next';
import { Image, StyleSheet, Text, View } from 'react-native';

import coin from '@assets/images/ui/credits.webp';
import timer from '@assets/images/ui/timer.webp';
import { Button } from '@/components/Button';
import { PlusSign } from '@/components/PlusSign';
import { UpgradeProgress } from '@/components/UpgradeProgress';
import { ValueChange } from '@/components/ValueChange';
import { MODULE_COLUMNS, MODULE_SHEET } from '@/constants/moduleSheet';
import type { UpgradeModule } from '@/constants/upgrades';

const ICON_SCALE = 0.88; // dp per sheet px

type UpgradeRowProps = {
  icon: UpgradeModule;
  /** Puts a timer over the icon. */
  timed?: boolean;
  name: string;
  description: string;
  level: number;
  maxLevel: number;
  current: string;
  /** Absent at the max level, like `price`. */
  next?: string;
  price?: number; // credits
  affordable: boolean;
  onUpgrade: () => void;
};

export function UpgradeRow({
  icon,
  timed,
  name,
  description,
  level,
  maxLevel,
  current,
  next,
  price,
  affordable,
  onUpgrade,
}: UpgradeRowProps) {
  const { t } = useTranslation();

  return (
    <View style={styles.root}>
      <UpgradeProgress level={level} maxLevel={maxLevel} />
      <View style={styles.icon}>
        <Sprite sheet={MODULE_SHEET} column={MODULE_COLUMNS[icon]} scale={ICON_SCALE} />
        {timed && <Image source={timer} style={styles.timer} />}
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.description}>{description}</Text>
        <ValueChange current={current} next={next} />
      </View>
      {price !== undefined ? (
        <Button
          title={String(price)}
          leading={<PlusSign />}
          icon={coin}
          accessibilityLabel={t('inventory.upgradeLabel', { price })}
          onPress={onUpgrade}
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
  timer: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 32, // dp
    height: 32, // dp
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
