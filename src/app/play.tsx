import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { Button, Credits, NavButton } from '@/components';

export default function Play() {
  const { t } = useTranslation();

  return (
    <View style={styles.root}>
      <Button title={t('menu.dive')} onPress={() => router.push('/game')} />
      <Button title={t('menu.shop')} onPress={() => router.push('/shop')} />
      <Button title={t('menu.inventory')} onPress={() => {}} />
      <View style={styles.credits}>
        <Credits />
      </View>
      <View style={styles.nav}>
        <NavButton />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8, // dp
  },
  credits: {
    position: 'absolute',
    top: 16, // dp
    right: 24, // dp
  },
  nav: {
    position: 'absolute',
    top: 16, // dp
    left: 16, // dp
  },
});
