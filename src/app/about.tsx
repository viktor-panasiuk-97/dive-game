import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import { NavButton } from '@/components';

export default function About() {
  const { t } = useTranslation();

  return (
    <View style={styles.root}>
      <View style={styles.nav}>
        <NavButton />
      </View>
      <Text style={styles.title}>{t('menu.about')}</Text>
      <Text style={styles.developer}>{t('about.developedBy')}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nav: {
    position: 'absolute',
    top: 16, // dp
    left: 16, // dp
  },
  title: {
    fontSize: 32,
  },
  developer: {
    marginTop: 12, // dp
    fontSize: 16,
  },
});
