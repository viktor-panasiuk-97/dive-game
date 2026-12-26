import { useTranslation } from 'react-i18next';
import { Image, StyleSheet, Text, View } from 'react-native';

import coin from '@assets/images/ui/credits.webp';
import { useProfileStore } from '@/store';

export function Credits() {
  const { t } = useTranslation();
  const credits = useProfileStore((state) => state.credits);

  return (
    <View style={styles.root} accessible accessibilityLabel={t('hud.credits', { value: credits })}>
      <Text style={styles.title} numberOfLines={1} adjustsFontSizeToFit>
        {credits}
      </Text>
      <Image source={coin} style={styles.icon} fadeDuration={0} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4, // dp
    maxWidth: 90, // dp
    paddingVertical: 2, // dp
    paddingHorizontal: 8, // dp
    borderRadius: 12, // dp
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  icon: {
    width: 20, // dp
    height: 20, // dp
  },
  title: {
    flexShrink: 1,
    fontSize: 16,
    fontWeight: '900',
    color: '#ffffff',
  },
});
