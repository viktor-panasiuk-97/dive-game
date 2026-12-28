import { StyleSheet, Text, View } from 'react-native';

const DOTS = '.'.repeat(100); // more than the widest row fits

type StatRowProps = {
  label: string;
  value: string;
};

export function StatRow({ label, value }: StatRowProps) {
  return (
    <View accessible style={styles.root}>
      <Text style={styles.text}>{label}</Text>
      <Text
        style={[styles.text, styles.dots]}
        numberOfLines={1}
        ellipsizeMode="clip"
        accessibilityElementsHidden
        importantForAccessibility="no"
      >
        {DOTS}
      </Text>
      <Text style={styles.text}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignSelf: 'stretch',
  },
  text: {
    fontSize: 13,
    color: '#ffffff',
  },
  dots: {
    flex: 1,
    marginHorizontal: 2, // dp
  },
});
