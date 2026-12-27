import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

type UpgradeProgressProps = {
  level: number;
  maxLevel: number;
};

export function UpgradeProgress({ level, maxLevel }: UpgradeProgressProps) {
  const { t } = useTranslation();

  return (
    <View
      style={styles.root}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={t('inventory.level', { level, maxLevel })}
    >
      <View style={[styles.fill, { width: `${(level / maxLevel) * 100}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 5, // dp
    backgroundColor: '#9fb8cc',
  },
  fill: {
    height: '100%',
    backgroundColor: '#2fbf4a',
  },
});
