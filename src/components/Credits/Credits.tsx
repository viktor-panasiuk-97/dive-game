import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import { useProfileStore } from '@/store';

export function Credits() {
  const { t } = useTranslation();
  const credits = useProfileStore((state) => state.credits);

  return (
    <View style={styles.root}>
      <Text style={styles.title} numberOfLines={1} adjustsFontSizeToFit>
        {t('hud.credits', { value: credits })}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    maxWidth: 90, // dp
    paddingVertical: 2, // dp
    paddingHorizontal: 8, // dp
    borderRadius: 12, // dp
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  title: {
    fontSize: 14,
    color: '#ffffff',
  },
});
