import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

type ConditionBarProps = {
  condition: number; // 0–1
};

/** Line along the top of a card showing the hull left. */
export function ConditionBar({ condition }: ConditionBarProps) {
  const { t } = useTranslation();

  return (
    <View
      style={styles.root}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={t('mechanic.condition', { percent: Math.round(condition * 100) })}
    >
      <View style={[styles.fill, { width: `${condition * 100}%` }]} />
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
