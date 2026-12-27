import { useTranslation } from 'react-i18next';
import { Image, StyleSheet, Text, View } from 'react-native';

import arrow from '@assets/images/ui/next.webp';

type ValueChangeProps = {
  current: string;
  next?: string;
};

export function ValueChange({ current, next }: ValueChangeProps) {
  const { t } = useTranslation();

  return (
    <View
      style={styles.root}
      accessible
      accessibilityLabel={next ? t('inventory.valueChange', { current, next }) : current}
    >
      <Text style={styles.text}>{current}</Text>
      {next && (
        <>
          <Image source={arrow} style={styles.arrow} fadeDuration={0} />
          <Text style={styles.text}>{next}</Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6, // dp
  },
  text: {
    flexShrink: 1,
    fontSize: 14,
    color: '#ffffff',
  },
  arrow: {
    width: 14, // dp
    height: 14, // dp
  },
});
