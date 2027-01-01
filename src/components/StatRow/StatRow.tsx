import { StyleSheet, Text, View } from 'react-native';

import type { ProductStat } from '@/hooks/useProductStat';
import { StatBar } from './StatBar';

export function StatRow({ label, value, bonus, suffix, bar }: ProductStat) {
  return (
    <View accessible style={styles.root}>
      <View style={styles.row}>
        <Text style={[styles.text, styles.label]} numberOfLines={1}>
          {label}
        </Text>
        <Text style={styles.text}>
          {value}
          {bonus && <Text style={styles.bonus}> {bonus}</Text>}
          {suffix && ` ${suffix}`}
        </Text>
      </View>
      {bar && <StatBar base={bar.base} total={bar.total} />}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    alignSelf: 'stretch',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 6, // dp
  },
  text: {
    fontSize: 13,
    color: '#ffffff',
  },
  label: {
    flexShrink: 1, // a long one ends with dots instead of overlapping the value
  },
  bonus: {
    color: '#4cd964',
  },
});
